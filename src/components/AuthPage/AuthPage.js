import React, { useState, useEffect } from "react";
import "./AuthPage.css";

const AuthPage = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  // Toggle between sign-in and sign-up forms
  const toggle = () => {
    setIsSignIn((prev) => !prev);
  };

  // Set default view to sign-in after 200ms (like your JS code)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSignIn(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`container ${isSignIn ? "sign-in" : "sign-up"}`} id="container">
      {/* FORM SECTION */}
      <div className="row">
        {/* SIGN UP FORM */}
        <div className="col align-items-center flex-col sign-up">
          <div className="form-wrapper align-items-center">
            <div className="form sign-up">
              <div className="input-group">
               
                <input type="text" placeholder="Username" />
              </div>
              <div className="input-group">
            
                <input type="email" placeholder="Email" />
              </div>
              <div className="input-group">
               
                <input type="password" placeholder="Password" />
              </div>
              <div className="input-group">
               
                <input type="password" placeholder="Confirm Password" />
              </div>
              <button>Sign up</button>
              <p>
                <span>Already have an account?</span>
                <b onClick={toggle} className="pointer">
                  Sign in here
                </b>
              </p>
            </div>
          </div>
        </div>

        {/* SIGN IN FORM */}
        <div className="col align-items-center flex-col sign-in">
          <div className="form-wrapper align-items-center">
            <div className="form sign-in">
              <div className="input-group">
                
                <input type="text" placeholder="Username" />
              </div>
              <div className="input-group">
              
                <input type="password" placeholder="Password" />
              </div>
              <button>Sign in</button>
              <p>
                <b>Forgot password?</b>
              </p>
              <p>
                <span>Don't have an account?</span>
                <b onClick={toggle} className="pointer">
                  Sign up here
                </b>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="row content-row">
        {/* SIGN IN CONTENT */}
        <div className="col align-items-center flex-col">
          <div className="text sign-in">
            <h2>Welcome</h2>
            <p>Sign in to continue</p>
          </div>
          <div className="img sign-in"></div>
        </div>

        {/* SIGN UP CONTENT */}
        <div className="col align-items-center flex-col">
          <div className="img sign-up"></div>
          <div className="text sign-up">
            <h2>Join with TriboOrgano</h2>
            <p>Create your account for Shop now</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
