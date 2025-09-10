const express = require("express");
const cors = require("cors");
const loggingMiddleware = require("./middleware/loggingMiddleware");

const app = express();
app.use(express.json());
app.use(cors());

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs"; 
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ5YWRhdmtodXNoaS4zMS4wMUBnbWFpbC5jb20iLCJleHAiOjE3NTc0OTE5OTgsImlhdCI6MTc1NzQ5MTA5OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjNhOWUzOWMyLWNmZjctNGMwOS05ZDJiLWU4OWEyYTc4YmJmOCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImtodXNoaSB5YWRhdiIsInN1YiI6ImIzZGIwNDg1LTQ4M2MtNGNlNS04YTA4LTY5NmU0Yzk3YWFjZSJ9LCJlbWFpbCI6InlhZGF2a2h1c2hpLjMxLjAxQGdtYWlsLmNvbSIsIm5hbWUiOiJraHVzaGkgeWFkYXYiLCJyb2xsTm8iOiIyMjAwOTExNTMwMDU3IiwiYWNjZXNzQ29kZSI6Ik5Xa3RCdSIsImNsaWVudElEIjoiYjNkYjA0ODUtNDgzYy00Y2U1LThhMDgtNjk2ZTRjOTdhYWNlIiwiY2xpZW50U2VjcmV0IjoiVndheVRuR2RGcXJkWGhTeCJ9.edeL7emtpzUmTBIX96zvnf7huCpuwFLt-Yd3q846UJ0"; 

app.post(
  "/shorten",
  loggingMiddleware(LOG_API_URL, ACCESS_TOKEN),
  (req, res) => {
    const { url } = req.body;
    const shortUrl = "http://short.ly/" + Math.random().toString(36).substring(7);
    res.json({ shortUrl });
  }
);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
