<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Microswab Welcome</title>
  <link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

    body, html {
      margin: 0;
      padding: 0;
      font-family: 'Inter', sans-serif;
      background: linear-gradient(135deg, #4f46e5, #9333ea);
      color: #fff;
      height: 100%;
      width: 100%;
    }

    .app-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      text-align: center;
      padding: 1rem;
    }

    header h1 {
      font-family: 'Pacifico', cursive;
      font-size: 2rem;
      margin-bottom: 2rem;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }

    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem 2rem;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      margin: 0.5rem 0;
      width: 250px;
      font-size: 1rem;
      text-align: center;
      transition: all 0.3s ease;
    }

    .btn img {
      width: 20px;
      height: 20px;
      margin-right: 10px;
    }

    .google-btn {
      background: #fff;
      color: #4f46e5;
    }

    .google-btn:hover {
      background: #f3f3f3;
    }

    .email-btn {
      background: #fbbf24;
      color: #1f2937;
    }

    .email-btn:hover {
      background: #fcd34d;
    }

    /* Full page email form overlay */
    .email-form-overlay {
      display: none;
      position: fixed;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #4f46e5, #9333ea);
      justify-content: center;
      align-items: center;
      flex-direction: column;
      z-index: 1000;
    }

    .email-form-overlay.active {
      display: flex;
    }

    .email-form {
      background: rgba(255,255,255,0.95);
      color: #1f2937;
      padding: 2rem;
      border-radius: 15px;
      display: flex;
      flex-direction: column;
      width: 90%;
      max-width: 400px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }

    .email-form input {
      padding: 0.8rem;
      margin: 0.5rem 0;
      border-radius: 10px;
      border: 1px solid #ccc;
      font-size: 1rem;
    }

    .email-form button {
      padding: 0.8rem;
      margin-top: 1rem;
      background: #4f46e5;
      color: #fff;
      font-weight: 600;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      transition: 0.3s;
    }

    .email-form button:hover {
      background: #4338ca;
    }

    .close-btn {
      background: transparent;
      border: none;
      color: #4f46e5;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      align-self: flex-end;
    }

    footer {
      position: absolute;
      bottom: 1rem;
      width: 100%;
      text-align: center;
      font-size: 0.85rem;
      color: #f0f0f0;
    }
  </style>
</head>
<body>
  <div class="app-container">
    <header>
      <h1>Welcome to Microswab 🎉</h1>
    </header>

    <div class="buttons">
      <div class="btn google-btn">
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo">
        Sign In with Google
      </div>
      <div class="btn email-btn">
        Sign In with Email
      </div>
    </div>
  </div>

  <!-- Full page email signup overlay -->
  <div class="email-form-overlay">
    <div class="email-form">
      <button class="close-btn">✖</button>
      <h2>Sign Up with Email</h2>
      <input type="email" id="email" placeholder="Your email" required>
      <input type="password" id="password" placeholder="Password" required>
      <button id="signupBtn">Sign Up</button>
      <p id="signupMessage"></p>
    </div>
  </div>

  <footer>Microswab: the future of learning skills and earning</footer>

  <!-- Firebase SDK -->
  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.6.1/firebase-app.js";
    import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.6.1/firebase-auth.js";

    const firebaseConfig = {
      apiKey: "AIzaSyA2TqPaz8H6kr9SCOv1akPjAjk52w35A0A",
      authDomain: "microswab-92d51.firebaseapp.com",
      projectId: "microswab-92d51",
      storageBucket: "microswab-92d51.firebasestorage.app",
      messagingSenderId: "575626862802",
      appId: "1:575626862802:web:79288cf8e87b8480b40d0b",
      measurementId: "G-TVKYXJRG4C"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();

    // Google Sign In
    document.querySelector('.google-btn').addEventListener('click', () => {
      signInWithPopup(auth, provider)
        .then(result => {
          alert(`Welcome ${result.user.displayName || result.user.email}`);
        })
        .catch(err => {
          alert(err.message);
        });
    });

    // Email Sign Up overlay
    const emailBtn = document.querySelector('.email-btn');
    const overlay = document.querySelector('.email-form-overlay');
    const closeBtn = document.querySelector('.close-btn');
    emailBtn.addEventListener('click', () => overlay.classList.add('active'));
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));

    // Email Sign Up functionality
    const signupBtn = document.getElementById('signupBtn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const signupMessage = document.getElementById('signupMessage');

    signupBtn.addEventListener('click', () => {
      const email = emailInput.value;
      const password = passwordInput.value;

      createUserWithEmailAndPassword(auth, email, password)
        .then(userCredential => {
          const user = userCredential.user;
          signupMessage.style.color = 'green';
          signupMessage.textContent = `Welcome, ${user.email}!`;
          emailInput.value = '';
          passwordInput.value = '';
        })
        .catch(error => {
          signupMessage.style.color = 'red';
          signupMessage.textContent = error.message;
        });
    });
  </script>
</body>
</html>
