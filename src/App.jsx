import React, { useState } from 'react'

function App() {
  const [activeTab, setActiveTab] = useState('login')

  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [loginErrors, setLoginErrors] = useState({})

  // Register form state
  const [regData, setRegData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    rollNo: '',
    agreeTerms: false
  })
  const [regErrors, setRegErrors] = useState({})

  // Toast state
  const [toast, setToast] = useState({ show: false, message: '', type: '' })

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000)
  }

  // --- Login Handlers ---
  const handleLoginChange = (e) => {
    const { id, value, type, checked } = e.target
    setLoginData(prev => ({ ...prev, [id.replace('login', '').toLowerCase()]: type === 'checkbox' ? checked : value }))
  }

  const validateLogin = () => {
    const errors = {}
    if (!loginData.email) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(loginData.email)) {
      errors.email = 'Please enter a valid email'
    }
    if (!loginData.password) {
      errors.password = 'Password is required'
    } else if (loginData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }
    setLoginErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (validateLogin()) {
      console.log('Login Data:', loginData)
      showToast('Login successful! Welcome back.', 'success')
    }
  }

  // --- Register Handlers ---
  const handleRegChange = (e) => {
    const { id, value, type, checked } = e.target
    const key = id.replace('reg', '').toLowerCase()
    setRegData(prev => ({ ...prev, [key]: type === 'checkbox' ? checked : value }))
  }

  const validateRegister = () => {
    const errors = {}
    if (!regData.name) {
      errors.name = 'Full name is required'
    }
    if (!regData.email) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(regData.email)) {
      errors.email = 'Please enter a valid email'
    }
    if (!regData.password) {
      errors.password = 'Password is required'
    } else if (regData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }
    if (!regData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password'
    } else if (regData.password !== regData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }
    if (!regData.rollNo) {
      errors.rollNo = 'Roll number is required'
    }
    if (!regData.agreeTerms) {
      errors.agreeTerms = 'You must agree to the terms'
    }
    setRegErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (validateRegister()) {
      console.log('Register Data:', regData)
      showToast('Account created successfully!', 'success')
    }
  }

  // --- Password Toggle ---
  const togglePassword = (inputId) => {
    const input = document.getElementById(inputId)
    if (input) {
      input.type = input.type === 'password' ? 'text' : 'password'
    }
  }

  return (
    <div className="container">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast toast-${toast.type}`}>
          <div className="toast-content">
            <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="header">
        <div className="logo">
          <i className="fas fa-university"></i>
        </div>
        <h1>Hani College</h1>
        <p>Student Portal Login</p>
      </div>

      {/* Form Container */}
      <div className="form-container">
        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            <i className="fas fa-sign-in-alt"></i> Login
          </button>
          <button
            className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            <i className="fas fa-user-plus"></i> Register
          </button>
        </div>

        {/* Login Form */}
        <form
          id="loginForm"
          className={`form ${activeTab === 'login' ? 'active' : ''}`}
          onSubmit={handleLogin}
        >
          <div className="input-group">
            <label htmlFor="loginEmail">
              <i className="fas fa-envelope"></i> Email Address
            </label>
            <input
              type="email"
              id="loginEmail"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleLoginChange}
              className={loginErrors.email ? 'error' : ''}
            />
            {loginErrors.email && <span className="error-message">{loginErrors.email}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="loginPassword">
              <i className="fas fa-lock"></i> Password
            </label>
            <div className="password-wrapper">
              <input
                type="password"
                id="loginPassword"
                placeholder="Enter your password"
                value={loginData.password}
                onChange={handleLoginChange}
                className={loginErrors.password ? 'error' : ''}
              />
              <i
                className="fas fa-eye toggle-password"
                onClick={() => togglePassword('loginPassword')}
              ></i>
            </div>
            {loginErrors.password && <span className="error-message">{loginErrors.password}</span>}
          </div>

          <div className="options">
            <label className="checkbox-container">
              <input
                type="checkbox"
                id="loginRememberMe"
                checked={loginData.rememberMe}
                onChange={handleLoginChange}
              />
              <span className="checkmark"></span>
              Remember Me
            </label>
            <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="submit-btn">
            <i className="fas fa-sign-in-alt"></i> Login
          </button>

          <div className="divider">
            <span>or login with</span>
          </div>

          <div className="social-login">
            <button type="button" className="social-btn google">
              <i className="fab fa-google"></i> Google
            </button>
            <button type="button" className="social-btn github">
              <i className="fab fa-github"></i> GitHub
            </button>
          </div>
        </form>

        {/* Register Form */}
        <form
          id="registerForm"
          className={`form ${activeTab === 'register' ? 'active' : ''}`}
          onSubmit={handleRegister}
        >
          <div className="input-group">
            <label htmlFor="regName">
              <i className="fas fa-user"></i> Full Name
            </label>
            <input
              type="text"
              id="regName"
              placeholder="Enter your full name"
              value={regData.name}
              onChange={handleRegChange}
              className={regErrors.name ? 'error' : ''}
            />
            {regErrors.name && <span className="error-message">{regErrors.name}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="regEmail">
              <i className="fas fa-envelope"></i> Email Address
            </label>
            <input
              type="email"
              id="regEmail"
              placeholder="Enter your email"
              value={regData.email}
              onChange={handleRegChange}
              className={regErrors.email ? 'error' : ''}
            />
            {regErrors.email && <span className="error-message">{regErrors.email}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="regPassword">
              <i className="fas fa-lock"></i> Password
            </label>
            <div className="password-wrapper">
              <input
                type="password"
                id="regPassword"
                placeholder="Create a password"
                value={regData.password}
                onChange={handleRegChange}
                className={regErrors.password ? 'error' : ''}
              />
              <i
                className="fas fa-eye toggle-password"
                onClick={() => togglePassword('regPassword')}
              ></i>
            </div>
            {regErrors.password && <span className="error-message">{regErrors.password}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="regConfirmPassword">
              <i className="fas fa-lock"></i> Confirm Password
            </label>
            <div className="password-wrapper">
              <input
                type="password"
                id="regConfirmPassword"
                placeholder="Confirm your password"
                value={regData.confirmPassword}
                onChange={handleRegChange}
                className={regErrors.confirmPassword ? 'error' : ''}
              />
              <i
                className="fas fa-eye toggle-password"
                onClick={() => togglePassword('regConfirmPassword')}
              ></i>
            </div>
            {regErrors.confirmPassword && (
              <span className="error-message">{regErrors.confirmPassword}</span>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="regRollNo">
              <i className="fas fa-id-card"></i> Roll Number
            </label>
            <input
              type="text"
              id="regRollNo"
              placeholder="Enter your roll number"
              value={regData.rollNo}
              onChange={handleRegChange}
              className={regErrors.rollNo ? 'error' : ''}
            />
            {regErrors.rollNo && <span className="error-message">{regErrors.rollNo}</span>}
          </div>

          <div className="terms">
            <label className="checkbox-container">
              <input
                type="checkbox"
                id="regAgreeTerms"
                checked={regData.agreeTerms}
                onChange={handleRegChange}
              />
              <span className="checkmark"></span>
              I agree to the <a href="#" onClick={(e) => e.preventDefault()}>Terms & Conditions</a>
            </label>
            {regErrors.agreeTerms && <span className="error-message">{regErrors.agreeTerms}</span>}
          </div>

          <button type="submit" className="submit-btn">
            <i className="fas fa-user-plus"></i> Create Account
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>&copy; 2026 Hani College. All rights reserved.</p>
        <p>Designed for Academic Submission</p>
      </div>
    </div>
  )
}

export default App