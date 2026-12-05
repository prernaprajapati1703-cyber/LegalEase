import { auth, db } from "./firebase.js";
import {
    addDoc,
    collection,
    serverTimestamp,
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// HTML Elements
const authModal = document.getElementById("authModal");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const closeAuth = document.getElementById("closeAuth");

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const authMessage = document.getElementById("authMessage");
const authSwitch = document.getElementById("authSwitch");
const authSwitchText = document.getElementById("authSwitchText");

let isSignup = false;
const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");

// Open Login
loginBtn.addEventListener("click", () => {
    isSignup = false;
    updateAuthForm();
    authModal.style.display = "flex";
});

// Open Signup
signupBtn.addEventListener("click", () => {
    isSignup = true;
    updateAuthForm();
    authModal.style.display = "flex";
});

// Close Modal
closeAuth.addEventListener("click", () => {
    authModal.style.display = "none";
});

// Switch Login / Signup
authSwitch.addEventListener("click", (e) => {
    e.preventDefault();
    isSignup = !isSignup;
    updateAuthForm();
});

// Update Form
function updateAuthForm() {
    authForm.reset();
    authMessage.textContent = "";

    authTitle.textContent = isSignup
        ? "Create Your Account"
        : "Login to LegalEase";

    authName.hidden = !isSignup;

    authName.required = isSignup;

    authSubmit.textContent = isSignup
        ? "Sign Up"
        : "Login";

    authSwitchText.textContent = isSignup
        ? "Already have an account?"
        : "Don't have an account?";

    authSwitch.textContent = isSignup
        ? "Login"
        : "Sign Up";
}

// Submit Form
authForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = authEmail.value.trim();
    const password = authPassword.value;
    const name = authName.value.trim();

    authSubmit.disabled = true;
    authMessage.textContent = "Please wait...";

    try {

        if (isSignup) {

            if (!name) {
                throw new Error("Please enter your name.");
            }

            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(result.user, {
                displayName: name
            });

            authMessage.textContent =
                "Account created successfully!";

        } else {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            authMessage.textContent =
                "Login successful!";

        }

    } catch (error) {

        authMessage.textContent = error.message;

    } finally {

        authSubmit.disabled = false;

    }
});

// Logout function for later use
window.logoutLegalEase = async function () {
    await signOut(auth);
};
// Check user login status
onAuthStateChanged(auth, (user) => {
    if (user) {
        loginBtn.style.display = "none";
        signupBtn.style.display = "none";
        logoutBtn.style.display = "inline-block";

        userName.textContent =
            "Welcome, " + (user.displayName || user.email);
    } else {
        loginBtn.style.display = "inline-block";
        signupBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";
        userName.textContent = "";
    }
});

// Logout functionality
logoutBtn.addEventListener("click", async () => {
    try {
        await signOut(auth);
        alert("Logged out successfully!");
    } catch (error) {
        alert(error.message);
    }
});// LegalEase Appointment Booking
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const user = auth.currentUser;

        if (!user) {
            alert("Please login before booking an appointment.");
            return;
        }

        const appointmentData = {
            userId: user.uid,
            clientName: document.getElementById("clientName").value.trim(),
            clientEmail: document.getElementById("clientEmail").value.trim(),
            clientPhone: document.getElementById("clientPhone").value.trim(),
            lawyer: document.getElementById("lawyerSelect").value,
            legalService: document.getElementById("legalService").value,
            appointmentDate: document.getElementById("appointmentDate").value,
            appointmentTime: document.getElementById("appointmentTime").value,
            legalIssue: document.getElementById("legalIssue").value.trim(),
            status: "Pending",
            createdAt: serverTimestamp()
        };

        try {
            await addDoc(collection(db, "appointments"), appointmentData);

            alert("Appointment booked successfully!");
            appointmentForm.reset();

        } catch (error) {
            console.error("Booking Error:", error);
            alert("Appointment booking failed: " + error.message);

    }
    });
}
// LEGAL EASE ADMIN DASHBOARD

const adminDashboard = document.getElementById("adminDashboard");
const scheduleForm = document.getElementById("lawyerScheduleForm");
const scheduleMessage = document.getElementById("scheduleMessage");

// Check Admin Login
onAuthStateChanged(auth, async (user) => {

    if (!adminDashboard) return;

    adminDashboard.style.display = "none";

    if (!user) return;

    try {

        const adminRef = doc(db, "admins", user.uid);
        const adminSnap = await getDoc(adminRef);

        if (
            adminSnap.exists() &&
            adminSnap.data().role === "admin"
        ) {
            adminDashboard.style.display = "block";
        }

    } catch (error) {

        console.error("Admin check failed:", error);

    }

});