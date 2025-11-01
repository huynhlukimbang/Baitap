import React from "react";
import "./SignUp.css";

function SignUp() {
  return (
    <div className="signup">
      <div className="signup-header">
        <h1>Sign Up</h1>
        <p>Have an account ?</p>
      </div>
      <form className="signup-form">
        <input type="Username" placeholder="Username" />
        <input type="Email" placeholder="Email" />
        <input type="Password" placeholder="Password" />
        <button>Sign up</button>
      </form>
    </div>
  );
}

export default SignUp;
