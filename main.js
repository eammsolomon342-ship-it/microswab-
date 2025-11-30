<!DOCTYPE html>  
<html lang="en">  
<head>  
  <meta charset="UTF-8">  
  <meta name="viewport" content="width=device-width, initial-scale=1.0">  
  <title>Microswab Welcome</title>  
  <link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet">  
  <style>  
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');  
  
    body {  
      margin: 0;  
      font-family: 'Inter', sans-serif;  
      display: flex;  
      flex-direction: column;  
      justify-content: flex-start;  
      align-items: center;  
      background: linear-gradient(135deg, #4f46e5, #9333ea);  
      color: #fff;  
      min-height: 100vh;  
    }  
  
    .app-container {  
      width: 100%;  
      max-width: 400px;  
      height: 100vh;  
      display: flex;  
      flex-direction: column;  
      justify-content: space-between;  
      margin: 0 auto;  
      padding: 1rem;  
      box-sizing: border-box;  
      background: linear-gradient(135deg, #4f46e5, #9333ea);  
    }  
  
    header {  
      text-align: center;  
      padding: 2rem 0 1rem 0;  
    }  
  
    header h1 {  
      font-family: 'Pacifico', cursive;  
      font-size: 2rem;  
      font-weight: 700;  
      margin: 0;  
      line-height: 1.2;  
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);  
    }  
  
    .container {  
      display: flex;  
      flex-direction: column;  
      justify-content: center;  
      align-items: center;  
      width: 100%;  
    }  
  
    .btn {  
      display: flex;  
      align-items: center;  
      justify-content: center;  
      padding: 0.9rem 1rem;  
      border-radius: 10px;  
      font-weight: 600;  
      cursor: pointer;  
      transition: all 0.3s ease;  
      margin: 0.3rem 0;  
      width: 90%;  
      max-width: 260px;  
      text-align: center;  
      font-size: 0.95rem;  
    }  
  
    .btn img {  
      width: 20px;  
      height: 20px;  
      margin-right: 10px;  
    }  
  
    .google-btn {  
      background: #fff;  
      color: #4f46e5;  
      box-shadow: 0 3px 5px rgba(0,0,0,0.1);  
    }  
  
    .google-btn:hover {  
      background: #f3f3f3;  
      transform: translateY(-1px);  
    }  
  
    .email-btn {  
      background: #fbbf24;  
      color: #1f2937;  
      box-shadow: 0 3px 5px rgba(0,0,0,0.1);  
    }  
  
    .email-btn:hover {  
      background: #fcd34d;  
      transform: translateY(-1px);  
    }  
  
    .login-btn {  
      background: transparent;  
      border: 2px solid #fff;  
      color: #fff;  
      box-shadow: 0 3px 5px rgba(0,0,0,0.1);  
    }  
  
    .login-btn:hover {  
      background: #fff;  
      color: #4f46e5;  
      transform: translateY(-1px);  
    }  
  
    /* Divider (slash style) */  
    .divider {  
      display: flex;  
      align-items: center;  
      text-align: center;  
      color: #e5e5e5;  
      font-size: 0.9rem;  
      margin: 1.5rem 0;  
      width: 90%;  
      max-width: 260px;  
    }  
  
    .divider::before,  
    .divider::after {  
      content: "";  
      flex: 1;  
      border-bottom: 1px solid #e5e5e5;  
    }  
  
    .divider:not(:empty)::before {  
      margin-right: 0.75em;  
    }  
  
    .divider:not(:empty)::after {  
      margin-left: 0.75em;  
    }  
  
    footer {  
      padding: 1rem 0;  
      font-size: 0.85rem;  
      color: #f0f0f0;  
      text-align: center;  
    }  
  </style>  
</head>  
<body>  
  <div class="app-container">  
    <header>  
      <h1>Welcome to Microswab 🎉🎉</h1>  
    </header>  
  
    <div class="container">  
      <div class="btn google-btn">  
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google Logo">  
        Sign In with Google  
      </div>  
      <div class="btn email-btn">  
        <img src="https://cdn-icons-png.flaticon.com/512/561/561127.png" alt="Email Logo">  
        Sign In with Email  
      </div>  
      <div class="btn login-btn">  
        Login  
      </div>  
  
      <!-- Divider -->  
      <div class="divider">or</div>  
    </div>  
  
    <footer>  
      Microswab: the future of learning skills and earning  
    </footer>  
  </div>  
</body>  
</html>  
  
