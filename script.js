import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// SIGN UP
document.getElementById("signupBtn").addEventListener("click", async () => {
  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      emailInput,
      passwordInput
    );

    alert("Signup successful ✅");

    document.getElementById("auth-section").style.display = "none";
    document.getElementById("skill-section").style.display = "block";

  } catch (error) {
    alert(error.message);
  }
});

// LOGIN
document.getElementById("loginBtn").addEventListener("click", async () => {
  const emailInput = document.getElementById("email").value;
  const passwordInput = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, emailInput, passwordInput);

    alert("Login successful ✅");

    document.getElementById("auth-section").style.display = "none";
    document.getElementById("skill-section").style.display = "block";

  } catch (error) {
    alert(error.message);
  }
});

// SAVE SKILLS
document.getElementById("saveSkillBtn").addEventListener("click", async () => {
  const user = auth.currentUser;

  if (!user) {
    alert("Not logged in");
    return;
  }

  const teach = document.getElementById("teachSkill").value;
  const learn = document.getElementById("learnSkill").value;

  try {
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      teach: teach,
      learn: learn
    });

    document.getElementById("status").innerText =
      "Skills saved successfully 🎉";

  } catch (error) {
    alert(error.message);
  }
});
