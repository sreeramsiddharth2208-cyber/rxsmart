
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCodaf41cB-uOuzZ2oo0bw1RtjBkdk6ncc",
  authDomain: "smart-prescription-manager.firebaseapp.com",
  projectId:"smart-prescription-manager",
  storageBucket: "smart-prescription-manager.firebasestorage.app",
  messagingSenderId: "408803691129",
  appId: "1:408803691129:web:ac1879e964866a485f22a8",
   measurementId: "G-JQKBPK23Q4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.addScope("profile");
  provider.addScope("email");

  try {
    const result = await signInWithPopup(auth, provider);
    await ensureUserProfile(result.user);
    return result.user;
  } catch (error) {
    console.error("Google sign-in failed:", error.message);
    throw error;
  }
}
export async function sendPhoneOTP(phoneNumber, recaptchaContainerId) {
  // phoneNumber format: "+919876543210"
  try {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      recaptchaContainerId,
      {
        size: "invisible", // silent reCAPTCHA — no checkbox shown to user
        callback: () => {},
      }
    );

    const confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber,
      window.recaptchaVerifier
    );

    return confirmationResult; // store this in React state
  } catch (error) {
    console.error("OTP send failed:", error.message);
    window.recaptchaVerifier?.clear();
    throw error;
  }
}

// ─────────────────────────────────────────────
// Phone Sign-In — Step 2: Verify OTP
// ─────────────────────────────────────────────
export async function verifyPhoneOTP(confirmationResult, otpCode) {
  try {
    const result = await confirmationResult.confirm(otpCode);
    await ensureUserProfile(result.user);
    return result.user;
  } catch (error) {
    console.error("OTP verification failed:", error.message);
    throw error;
  }
}

// ─────────────────────────────────────────────
// Sign Out
// ─────────────────────────────────────────────
export async function logOut() {
  await signOut(auth);
}

// ─────────────────────────────────────────────
// Auth state observer — use in your App root
// ─────────────────────────────────────────────
// Usage:
//   useEffect(() => {
//     const unsub = onAuthStateChange((user) => setUser(user));
//     return unsub;
//   }, []);
export function onAuthStateChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// ─────────────────────────────────────────────
// Firestore: create user profile on first login
// ─────────────────────────────────────────────
async function ensureUserProfile(user) {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    // First time — create profile document
    await setDoc(userRef, {
      uid: user.uid,
      displayName: user.displayName || null,
      email: user.email || null,
      phone: user.phoneNumber || null,
      photoURL: user.photoURL || null,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
    });
  } else {
    // Returning user — just update last login
    await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true });
  }
}
