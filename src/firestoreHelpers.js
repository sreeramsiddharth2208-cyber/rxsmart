import {
  collection, doc, addDoc, setDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where,
  serverTimestamp, Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// ── Prescriptions ────────────────────────────────────

/** Save a new prescription (from AI extraction) */
export async function savePrescription(uid, rxData) {
  const { medications, appointments, ...rxMeta } = rxData;

  // 1. Create prescription document
  const prescRef = await addDoc(
    collection(db, "users", uid, "prescriptions"),
    {
      ...rxMeta,
      isActive: true,
      uploadedAt: serverTimestamp(),
    }
  );

  // 2. Save medications as sub-collection
  for (const med of medications) {
    await addDoc(collection(db, "users", uid, "prescriptions", prescRef.id, "medications"), {
      ...med,
      addedAt: serverTimestamp(),
    });
  }

  // 3. Save appointments as sub-collection
  for (const appt of appointments) {
    await addDoc(collection(db, "users", uid, "prescriptions", prescRef.id, "appointments"), {
      ...appt,
      completed: false,
      createdAt: serverTimestamp(),
    });
  }

  return prescRef.id;
}

/** Load all prescriptions for a user (with meds + appts) */
export async function loadPrescriptions(uid) {
  const snap = await getDocs(
    query(collection(db, "users", uid, "prescriptions"), orderBy("uploadedAt", "desc"))
  );

  const prescriptions = [];
  for (const d of snap.docs) {
    const rx = { id: d.id, ...d.data() };

    // Load medications
    const medsSnap = await getDocs(collection(db, "users", uid, "prescriptions", d.id, "medications"));
    rx.medications = medsSnap.docs.map(m => ({ id: m.id, ...m.data() }));

    // Load appointments
    const apptsSnap = await getDocs(collection(db, "users", uid, "prescriptions", d.id, "appointments"));
    rx.appointments = apptsSnap.docs.map(a => ({ id: a.id, ...a.data() }));

    prescriptions.push(rx);
  }

  return prescriptions;
}

/** Delete a prescription and all its sub-collections */
export async function deletePrescription(uid, prescriptionId) {
  // Delete sub-collections first
  for (const sub of ["medications", "appointments"]) {
    const subSnap = await getDocs(collection(db, "users", uid, "prescriptions", prescriptionId, sub));
    for (const d of subSnap.docs) await deleteDoc(d.ref);
  }
  await deleteDoc(doc(db, "users", uid, "prescriptions", prescriptionId));
}

// ── Medications ──────────────────────────────────────

export async function addMedication(uid, prescriptionId, med) {
  return addDoc(
    collection(db, "users", uid, "prescriptions", prescriptionId, "medications"),
    { ...med, addedAt: serverTimestamp() }
  );
}

export async function deleteMedication(uid, prescriptionId, medId) {
  return deleteDoc(doc(db, "users", uid, "prescriptions", prescriptionId, "medications", medId));
}

// ── Appointments ─────────────────────────────────────

export async function addAppointment(uid, prescriptionId, appt) {
  return addDoc(
    collection(db, "users", uid, "prescriptions", prescriptionId, "appointments"),
    { ...appt, completed: false, createdAt: serverTimestamp() }
  );
}

export async function markAppointmentDone(uid, prescriptionId, apptId) {
  return updateDoc(
    doc(db, "users", uid, "prescriptions", prescriptionId, "appointments", apptId),
    { completed: true }
  );
}

export async function deleteAppointment(uid, prescriptionId, apptId) {
  return deleteDoc(doc(db, "users", uid, "prescriptions", prescriptionId, "appointments", apptId));
}

// ── Daily Reminder Check-offs ─────────────────────────

/** Save which reminders are checked off for today */
export async function saveDailyChecks(uid, dateStr, checks) {
  // dateStr: "2026-05-29"
  return setDoc(
    doc(db, "users", uid, "reminders", dateStr),
    { checks, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

/** Load today's check-off state */
export async function loadDailyChecks(uid, dateStr) {
  const snap = await getDoc(doc(db, "users", uid, "reminders", dateStr));
  return snap.exists() ? snap.data().checks : {};
}