
import "./Login.css";

import emailIcon from "./assets/email.png";
import passwordIcon from "./assets/password.png";

function Login() {

  return (
    <div className="container">

      <div className="form">

        <h1>Welcome Back</h1>
        <p>Login to your Account</p>

        <div className="input-box">
          <img src={emailIcon} alt="Email" />
          <input type="email" placeholder="Email Address" />
        </div>

        <div className="input-box">
          <img src={passwordIcon} alt="Password" />
          <input type="password" placeholder="Password" />
        </div>

        <div className="buttons">

          <button className="signup-btn">
            Sign Up
          </button>

          <button className="login-btn">
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default Login;
