
import { useState } from "react";
import SignUpForm from "./SignUpForm";
import SignInForm from "./SigninForm";

const AuthPage: React.FC = () =>{
  const [isNewAccount, setNewAccountType] = useState(false);

  const handleAccountSwitch = (isNew: boolean) => {
    setNewAccountType(isNew);
  }

  return(
    <>
    <div className="login-page">
      {isNewAccount ? <SignUpForm/> : <SignInForm/> }
      <p style={{marginTop: '3rem', textAlign: 'center', color: '#cccccd', whiteSpace: 'nowrap'}}>----------------------- or -----------------------</p>
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between'}}>
      {isNewAccount ? <><span>if you already have an Account?</span><button className="new-account-btn" onClick={() => handleAccountSwitch(false)}>Sign in Account</button> </>: <><span>if you don't have an Account?</span><button className="new-account-btn" onClick={() => handleAccountSwitch(true)}>Create Account</button></>}
      
    </div>
    </>
  );
}

export default AuthPage;