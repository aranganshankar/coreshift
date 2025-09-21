// Firebase Authentication
const auth = firebase.auth();

// Redirect authenticated users
auth.onAuthStateChanged(user => {
  if (user) {
    if (window.location.pathname.includes('login.html') || window.location.pathname.includes('signup.html')) {
      window.location.href = 'index.html';
    }
  } else {
    if (window.location.pathname.includes('index.html') || window.location.pathname.includes('journal.html')) {
      window.location.href = 'login.html';
    }
  }
});

// Login
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error');
    try {
      await auth.signInWithEmailAndPassword(email, password);
    } catch (error) {
      errorEl.textContent = error.message;
    }
  });
}

// Google Sign-In
const googleSignInBtn = document.getElementById('google-signin-btn');
if (googleSignInBtn) {
  googleSignInBtn.addEventListener('click', async () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
      await auth.signInWithPopup(provider);
    } catch (error) {
      document.getElementById('login-error').textContent = error.message;
    }
  });
}

// Signup
const signupForm = document.getElementById('signup-form');
if (signupForm) {
  signupForm.addEventListener('submit', async e => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const errorEl = document.getElementById('signup-error');
    try {
      await auth.createUserWithEmailAndPassword(email, password);
    } catch (error) {
      errorEl.textContent = error.message;
    }
  });
}

// Logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await auth.signOut();
  });
}