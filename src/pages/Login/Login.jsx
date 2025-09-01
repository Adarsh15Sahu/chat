import React, {useState} from 'react'
import './Login.css'
import Assets from '../../assets/assets'
function Login() {

    const [currState, setCurrState] = useState('Sign Up')

    return (
        <div className='login'>
            <img src={Assets.logo_big} className='logo' />
            <form className='login-form'>
                <h2>{currState === 'Sign Up' ? "Welcome to ChitChat " : "Welcome Back"}</h2>
                {currState === 'Sign Up' ? <input type="text" placeholder="Username" required className="form-input" />: null}

                <input type="email" placeholder="Email" required className="form-input" />
                <input type="password" placeholder="Password" required className="form-input" />
                <button type="submit">{currState === 'Sign Up' ? "Create Account" : "Sign In"}</button>
                <div className="login-term">
                    <input type='checkbox' />
                    <p>Agree to terms of use and privacy policy</p>
                </div>
                <div className="login-forget">
                    {currState === "Sign Up" ? <p className='login-toggle'> Already have an account? <span onClick={() => setCurrState('Login')}>click here</span></p> : <p className='login-toggle'> Create an account? <span onClick={() => setCurrState('Sign Up')}>click here</span></p>}
                </div>
            </form>
        </div>
    )
}

export default Login
