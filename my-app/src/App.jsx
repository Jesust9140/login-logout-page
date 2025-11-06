import { useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

export default function App() {
  const navigate = useNavigate();// Move in between routers within react 
  const location = useLocation(); // Know URL Info(current path, query params) 
  const [searchParams] = useSearchParams();// Read/change query params 
  const [isLoggedIn, setIsLoggedIn] = useState(false);// track login state 
  const [isLogin, setIsLogin] = useState(true); // toggle between login/signup modes
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  }); // store input fields data
const [loading, setLoading] = useState(false); // track loading state
const [error, setError] = useState(""); // track error state

const toggleMode = () => {
  setIsLogin(!isLogin);
  setError(""); // clear errors when switching modes
  setFormData({ username: '', password: '', confirmPassword: '' }); // reset form
};

const handleInputChange = (e) => {
  setFormData({
    ...formData, // spread operator to copy existing form data
    [e.target.name]: e.target.value // update the specific field that changed
  });
};

const handleSubmit = async (e) => {
  e.preventDefault(); // prevent default form submission behavior
  setLoading(true); // set loading state to true
  setError(""); // reset error state

  // Basic validation for signup mode
  if (!isLogin && formData.password !== formData.confirmPassword) {
    setError("Passwords don't match!");
    setLoading(false);
    return;
  }

  try {
    // Simulate an API call for login/signup
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoggedIn(true); // set login state to true on success
    navigate('/dashboard'); // navigate to dashboard after successful login/signup
  } catch (error) {
    setError(isLogin ? 'Login failed. Please try again.' : 'Signup failed. Please try again.'); // set error message on failure
  } finally {
    setLoading(false); // reset loading state
  }
};

 return (
    <>
      <div className="form">
        <h1 className="logo-button">Lootdrop</h1>

        <div className="auth-toggle">
          <button
            className={`toggle-btn ${isLogin ? 'active' : ''}`}
            onClick={() => !isLogin && toggleMode()}
          >
            Sign In
          </button>
          <button
            className={`toggle-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => isLogin && toggleMode()}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="control block-cube block-input">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleInputChange}
            />
            <div className="bg-top">
              <div className="bg-inner"></div>
            </div>
            <div className="bg-right">
              <div className="bg-inner"></div>
            </div>
            <div className="bg">
              <div className="bg-inner"></div>
            </div>
          </div>

          <div className="control block-cube block-input">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
            />
            <div className="bg-top">
              <div className="bg-inner"></div>
            </div>
            <div className="bg-right">
              <div className="bg-inner"></div>
            </div>
            <div className="bg">
              <div className="bg-inner"></div>
            </div>
          </div>

          {!isLogin && (
            <div className="control block-cube block-input">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
              />
              <div className="bg-top">
                <div className="bg-inner"></div>
              </div>
              <div className="bg-right">
                <div className="bg-inner"></div>
              </div>
              <div className="bg">
                <div className="bg-inner"></div>
              </div>
            </div>
          )}

          {error && <p className="error">{error}</p>}

          <button className="btn block-cube block-cube-hover" type="submit" disabled={loading}>
            <span className="text">
              {loading ? "Loading..." : (isLogin ? "Log In" : "Sign Up")}
            </span>
            <div className="bg-top">
              <div className="bg-inner"></div>
            </div>
            <div className="bg-right">
              <div className="bg-inner"></div>
            </div>
            <div className="bg">
              <div className="bg-inner"></div>
            </div>
          </button>
        </form>
      </div>
    </>
  )
}