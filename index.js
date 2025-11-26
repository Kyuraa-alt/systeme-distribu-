import express from "express";

const app = express();
const port = 3002;
//t7adher l api , tekho requete ml front ta3ti lel back
app.get("/",(req,res)=>{
    res.send(`
            <html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Service 2</title>
  <style>
    body {
      margin: 0;
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: radial-gradient(circle at top, #0a0f1f 0%, #000 70%);
      font-family: "Segoe UI", Arial, sans-serif;
      overflow: hidden;
    }

    /* Futuristic animated background grid */
    body::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: 
        linear-gradient(#1a1a1a 1px, transparent 1px),
        linear-gradient(90deg, #1a1a1a 1px, transparent 1px);
      background-size: 40px 40px;
      opacity: 0.15;
      animation: gridMove 20s linear infinite;
    }

    @keyframes gridMove {
      from { transform: translateY(0); }
      to { transform: translateY(40px); }
    }

    .container {
      position: relative;
      padding: 40px 50px;
      border-radius: 20px;
      text-align: center;

      /* Glassmorphism + neon */
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 0 25px #00eaff55, 0 0 10px #00eaff33 inset;
      animation: fadeIn 1.2s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }

    h1 {
      font-size: 38px;
      margin-bottom: 10px;
      color: #00eaff;
      text-shadow: 0 0 10px #00eaffaa;
      letter-spacing: 1px;
    }

    p {
      font-size: 18px;
      color: #e0e0e0;
      letter-spacing: 0.5px;
    }
  </style>
</head>

<body>
  <div class="container">
    <h1>Hello from Service 2!</h1>
    <p>Welcome to Service 2 page</p>
  </div>

  <script>
    alert("Hello from Service 2!");
  </script>
</body>
</html>


        
        `)



});
app.listen(port,()=>) {
    console.log(`Service 2 is running on port ${port}`);
});