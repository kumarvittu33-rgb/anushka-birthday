* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Poppins', sans-serif;
}

body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #ffd6e8, #ffeef6);
  overflow: hidden;
}

.container {
  text-align: center;
  background: rgba(255, 255, 255, 0.8);
  padding: 35px;
  border-radius: 25px;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

h1 {
  color: #ff4f91;
  font-size: 32px;
}

h2 {
  margin-top: 10px;
  color: #e91e63;
  font-size: 28px;
}

.subtitle {
  margin: 20px 0;
  color: #555;
}

button {
  background: #ff4f91;
  color: white;
  border: none;
  padding: 14px 25px;
  border-radius: 50px;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: scale(1.05);
}

#surprise {
  margin-top: 25px;
  animation: fade 1s ease;
}

.hidden {
  display: none;
}

h3 {
  color: #ff4f91;
  margin-bottom: 15px;
}

#message {
  color: #e91e63;
  font-size: 18px;
}

p {
  line-height: 1.6;
  color: #444;
}

@keyframes fade {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
