
import { useState } from "react";

const LoginPage: React.FC = () =>{
  const [isNewAccount, setNewAccount] = useState(false);

  const setAccountType = (accountFlag: boolean) => {
    setNewAccount(accountFlag);
  }
  return(
    <>
    <div className="login-page">

      <label htmlFor="email">User name or Email</label>
      <input type="email"/>

      <label htmlFor="password">Password</label>
      <input type="password"/>
      {isNewAccount ? <><label htmlFor="password">Confirm Password</label> <input type="password"/></> : null}

      <a href="">Forget Password?</a>
      {isNewAccount ? <button className="btn-sign-in">Sign up</button> : <button className="btn-sign-in">Sign in</button>}

      <p style={{marginTop: '3rem', textAlign: 'center', color: '#cccccd', whiteSpace: 'nowrap'}}>----------------------- or -----------------------</p>
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between'}}>
      {isNewAccount ? <><span>if you already have an Account?</span><button className="new-account-btn" onClick={() => setAccountType(false)}>Sign in Account</button> </>: <><span>if you don't have an Account?</span><button className="new-account-btn" onClick={() => setAccountType(true)}>Create Account</button></>}
      
    </div>
    </>
  );
}

export default LoginPage;