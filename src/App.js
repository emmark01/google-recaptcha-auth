import { useState, useRef } from 'react';
import logo from './logo.svg';
import './App.css';
import ReCAPTCHA from 'react-google-recaptcha';

function App() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const recaptcha = useRef()

  const submitForm = async (e) => {
    e.preventDefault()
    const captchaValue = recaptcha.current.getValue()
    if (!captchaValue) {
      alert('Please verify the reCAPTHCA!')
    } else {
      const res = await fetch('http://localhost:8000/verify', {
        method: 'POST',
        body: JSON.stringify({ captchaValue }),
        headers: {
          'content-type': 'application/json',
        },
      })
      const data = await res.json()
      if (data.success) {
        // make form submission
        alert('Form submission successful!')
      } else {
        alert('reCAPTCHA validation failed!')
      }
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Sign up for Newsletter
        </p>
      </header>
      <form onSubmit={submitForm}>
        <input 
          name="Email"
          type={'email'}
          value={email}
          required
          placeholder='test@example.com'
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          name="Name"
          type={'name'}
          value={name}
          required
          placeholder='Joe'
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Sign up</button>
        <ReCAPTCHA ref={recaptcha} sitekey={process.env.REACT_APP_SITE_KEY} />
      </form>
    </div>
  );
}

export default App;
