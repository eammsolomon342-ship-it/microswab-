<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Create Profile - Microswab</title>

  <link href="https://fonts.googleapis.com/css2?family=Pacifico&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">

  <style>
    :root{
      --dark-purple-1: #2b0b4f; /* darker */
      --dark-purple-2: #4f239b; /* mid */
      --accent-yellow: #fbbf24;
    }

    html,body{height:100%;margin:0;}
    body {
      margin: 0;
      font-family: 'Inter', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, var(--dark-purple-1), var(--dark-purple-2));
      min-height: 100vh;
      color: #fff;
    }

    .container {
      width: 100%;
      max-width: 420px;
      padding: 1.5rem;
      border-radius: 16px;
      box-sizing: border-box;
      /* subtle glass effect */
      background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02));
      box-shadow: 0 8px 30px rgba(15, 12, 40, 0.5);
      border: 1px solid rgba(255,255,255,0.04);
    }

    h1 {
      font-family: 'Pacifico', cursive;
      font-size: 1.9rem;
      text-align: center;
      margin: 0 0 14px;
      color: #fff;
      text-shadow: 2px 4px 18px rgba(0,0,0,0.5);
    }

    .step { display: none; }
    .step.active { display: block; animation: fadeIn 0.35s ease; }
    @keyframes fadeIn { from {opacity: 0; transform: translateY(6px);} to {opacity: 1; transform: translateY(0);} }

    .profile-wrapper {
      position: relative;
      margin: 1rem auto;
      width: 120px;
      height: 120px;
    }

    .profile-picture {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(180deg,#fff,#efefef);
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(0,0,0,0.35);
      border: 4px solid rgba(255,255,255,0.06);
    }

    .profile-picture svg{ width: 65px; height: 65px; fill: #4b4b4b; opacity:0.95; }

    .profile-picture img{ width:100%; height:100%; object-fit:cover; display:block; }

    .camera-icon {
      position: absolute;
      bottom: -10px;
      right: -10px;
      background: var(--dark-purple-2);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      box-shadow: 0 6px 20px rgba(0,0,0,0.45);
      cursor: pointer;
      border: 3px solid #fff;
    }
    .camera-icon svg{ width:20px; height:20px; fill:#fff; }

    input[type='file']{ display:none; }

    .input-group{ margin-bottom: 12px; display:flex; flex-direction:column; color:#fff; }
    .input-group label{ font-weight:600; margin-bottom:6px; font-size:0.95rem; color:rgba(255,255,255,0.95); }
    .input-group input,
    .input-group textarea,
    .input-group select {
      padding: 0.85rem;
      border-radius: 10px;
      border: none;
      font-size: 0.95rem;
      outline: none;
      background: rgba(255,255,255,0.06);
      color: #fff;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.02);
    }
    .input-group input::placeholder,
    .input-group textarea::placeholder { color: rgba(255,255,255,0.65); }

    textarea{ resize: none; min-height:72px; }

    .btn {
      background: var(--accent-yellow);
      color: #111;
      border: none;
      padding: 0.95rem;
      border-radius: 12px;
      font-weight: 700;
      width: 100%;
      margin-top: 0.9rem;
      cursor: pointer;
      transition: transform .12s ease, box-shadow .12s ease;
      box-shadow: 0 6px 18px rgba(0,0,0,0.25);
    }
    .btn:hover{ transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.33); }

    .small-btn {
      background: transparent;
      color: #fff;
      border: 1px dashed rgba(255,255,255,0.18);
      padding: 0.6rem 0.8rem;
      border-radius: 10px;
      cursor: pointer;
      font-weight:600;
      width:100%;
      text-align:left;
    }

    /* learn skills panel (hidden until button click) */
    .learn-panel {
      margin-top:8px;
      padding: 10px;
      border-radius: 10px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.04);
      display: none;
      max-height: 220px;
      overflow:auto;
    }

    .skill-item {
      display:flex;
      align-items:center;
      gap:10px;
      padding:6px 4px;
      border-radius:8px;
      cursor:pointer;
    }
    .skill-item input[type="checkbox"]{ width:16px; height:16px; }

    .muted { color: rgba(255,255,255,0.7); font-size:0.95rem; margin-bottom:8px; }

    /* mobile */
    @media (max-width:420px){ .container{padding:16px;} h1{font-size:1.6rem;} }
  </style>
</head>
<body>
  <div class="container">
    <h1>Create Your Profile 🎉</h1>

    <!-- STEP 1 -->
    <div class="step active" id="step1">
      <div class="profile-wrapper">
        <label for="profile-upload" class="profile-picture" id="profilePreview" title="Click to upload">
          <!-- default avatar -->
          <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 8-4 8-4s8 0 8 4v1H4v-1z"/></svg>
        </label>
        <input type="file" id="profile-upload" accept="image/*"/>
        <div class="camera-icon" id="cameraBtn" title="Upload photo">
          <svg viewBox="0 0 24 24"><path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm9-11h-3.17l-1.83-2H8l-1.83 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/></svg>
        </div>
      </div>

      <div class="input-group">
        <label>First Name</label>
        <input id="firstName" type="text" placeholder="Enter your first name">
      </div>

      <div class="input-group">
        <label>Second Name</label>
        <input id="lastName" type="text" placeholder="Enter your second name">
      </div>

      <div class="input-group">
        <label>Bio</label>
        <textarea id="bio" rows="3" placeholder="Tell us about yourself..."></textarea>
      </div>

      <div class="input-group">
        <label>Skills You Want to Teach</label>
        <select id="teachSkills" multiple>
          <option>Web Development</option>
          <option>Graphic Design</option>
          <option>Video Editing</option>
          <option>Marketing</option>
          <option>UI/UX Design</option>
          <option>Data Analysis</option>
        </select>
      </div>

      <button class="btn" onclick="nextStep()">Next</button>
    </div>

    <!-- STEP 2 -->
    <div class="step" id="step2">
      <div class="input-group">
        <label>Skills You Want to Learn</label>

        <!-- button that reveals the skills list -->
        <button id="showLearnBtn" class="small-btn" type="button">Select skills to learn ▾</button>

        <!-- hidden panel, will "pump out" when user clicks the button -->
        <div class="learn-panel" id="learnPanel">
          <div class="muted">Tap to select the skills you want to learn</div>

          <!-- We'll render checkboxes here dynamically -->
          <div id="learnList">
            <!-- items injected by JS -->
          </div>
        </div>
      </div>

      <div class="input-group">
        <label>Where Are You From?</label>
        <input id="country" type="text" placeholder="Search your country...">
      </div>

      <button class="btn" onclick="saveProfile()">Done</button>
    </div>
  </div>

  <!-- Firebase-connected logic (profile save + image upload + auth guard) -->
  <script type="module">
    // Firebase imports (v10)
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
    import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";
    import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-storage.js";
    import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

    // ======= your firebase config (you provided) =======
    const firebaseConfig = {
      apiKey: "AIzaSyA2TqPaz8H6kr9SCOv1akPjAjk52w35A0A",
      authDomain: "microswab-92d51.firebaseapp.com",
      projectId: "microswab-92d51",
      storageBucket: "microswab-92d51.firebasestorage.app",
      messagingSenderId: "575626862802",
      appId: "1:575626862802:web:79288cf8e87b8480b40d0b",
      measurementId: "G-TVKYXJRG4C"
    };

    // init
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    const storage = getStorage(app);
    const auth = getAuth(app);

    // UI elements
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const profileUpload = document.getElementById('profile-upload');
    const profilePreview = document.getElementById('profilePreview');
    const cameraBtn = document.getElementById('cameraBtn');

    const firstNameEl = document.getElementById('firstName');
    const lastNameEl = document.getElementById('lastName');
    const bioEl = document.getElementById('bio');
    const teachSkillsEl = document.getElementById('teachSkills');
    const countryEl = document.getElementById('country');

    const showLearnBtn = document.getElementById('showLearnBtn');
    const learnPanel = document.getElementById('learnPanel');
    const learnList = document.getElementById('learnList');

    // sample learn-skill options (we can easily change later)
    const learnOptions = [
      "Coding",
      "Public Speaking",
      "Content Writing",
      "Photography",
      "Business Strategy",
      "Animation",
      "Data Analysis",
      "UI/UX Design",
      "Video Editing"
    ];

    // populate learn list when requested
    function renderLearnOptions() {
      learnList.innerHTML = "";
      learnOptions.forEach((skill, i) => {
        const id = `learn_${i}`;
        const div = document.createElement('div');
        div.className = 'skill-item';
        div.innerHTML = `
          <input type="checkbox" id="${id}" value="${skill}">
          <label for="${id}" style="color:rgba(255,255,255,0.9)">${skill}</label>
        `;
        learnList.appendChild(div);
      });
    }

    // toggle panel on button
    showLearnBtn.addEventListener('click', () => {
      const isVisible = learnPanel.style.display === 'block';
      if (!isVisible) {
        renderLearnOptions();
        learnPanel.style.display = 'block';
        showLearnBtn.textContent = 'Hide skills ▴';
      } else {
        learnPanel.style.display = 'none';
        showLearnBtn.textContent = 'Select skills to learn ▾';
      }
    });

    // camera & file input click
    cameraBtn.addEventListener('click', () => profileUpload.click());
    profilePreview.addEventListener('click', () => profileUpload.click());

    let uploadedFile = null;
    profileUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      uploadedFile = file;
      // preview
      const imgURL = URL.createObjectURL(file);
      profilePreview.innerHTML = `<img src="${imgURL}" alt="profile">`;
    });

    // step navigation
    window.nextStep = () => {
      // basic validation
      if (!firstNameEl.value.trim() || !lastNameEl.value.trim()) {
        alert('Please enter your first and second name before continuing.');
        return;
      }
      step1.classList.remove('active');
      step2.classList.add('active');
      // scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // auth guard
    let currentUser = null;
    onAuthStateChanged(auth, (user) => {
      if (user) {
        currentUser = user;
      } else {
        alert('You must be signed in to create a profile. Redirecting to sign-in.');
        // redirect to root or sign-in page
        window.location.href = '/';
      }
    });

    // collect selected learn skills
    function getSelectedLearnSkills(){
      const checked = Array.from(learnList.querySelectorAll('input[type="checkbox"]:checked'));
      return checked.map(c => c.value);
    }

    // Save profile (uploads image first if any)
    window.saveProfile = async () => {
      if (!currentUser) return alert('Not signed in.');

      // gather fields
      const firstName = firstNameEl.value.trim();
      const lastName  = lastNameEl.value.trim();
      const bio       = bioEl.value.trim();
      const teachSkills = Array.from(teachSkillsEl.selectedOptions).map(o => o.value);
      const learnSkills = getSelectedLearnSkills();
      const country = countryEl.value.trim();

      if (!firstName || !lastName) {
        return alert('Please fill your name.');
      }

      try {
        // upload image if there is one
        let photoURL = "";
        if (uploadedFile) {
          const storagePath = `profileImages/${currentUser.uid}_${Date.now()}`;
          const ref = storageRef(storage, storagePath);
          await uploadBytes(ref, uploadedFile);
          photoURL = await getDownloadURL(ref);
        }

        const docRef = doc(db, 'users', currentUser.uid);
        const payload = {
          firstName,
          lastName,
          bio,
          teachSkills,
          learnSkills,
          country,
          photoURL,
          createdAt: new Date().toISOString()
        };

        await setDoc(docRef, payload);

        alert('🎉 Profile created successfully!');
        // redirect to home (change to your actual dashboard page)
        window.location.href = 'home.html';
      } catch (err) {
        console.error(err);
        alert('Error saving profile: ' + (err.message || err));
      }
    };
  </script>
</body>
</html>