import React from "react";
import "./SignIn.css";
function SignIn() {
  return (
    <div className="signin">
      <div className="signin-header">
        <h1 className="hh1">Sign in</h1>
        <p>Need an account ?</p>
      </div>
      <form className="signin-form">
        <input type="email" placeholder="Name" />
        <input type="passWord" placeholder="Password" />
        <button>Sign in</button>
      </form>
    </div>
  );
}

export default SignIn;
