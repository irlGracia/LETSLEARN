import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizContext } from '../context/QuizContext';

export default function LoginPage() {
  const { setUser } = useContext(QuizContext);
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email) {
      setUser({ email });
      navigate('/builder');
    }
  };

  return (
    <div className="videoContainer">
      <video muted autoPlay loop src="./newestblocks.mp4"></video>
      <div className="heading">
        <h1>LETS LEARN</h1>
      </div>
    <div className="loginContainer">
      <h2>Login</h2>
      <form
  onSubmit={(e) => {
    e.preventDefault(); // Prevent page reload
    handleLogin();      // Trigger login logic
  }}
>
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
  <button type="submit">Login</button>
</form>
    </div>
    </div>
  );
}




