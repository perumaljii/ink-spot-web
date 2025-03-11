
import UserProfileForm from "@/pages/user_profile/UserProfileForm";
import UserImg from  "../../assets/images/user.jpg"

const UserProfile: React.FC = () => {
  return(
    <>
    <section className="user-profile-section" style={{marginTop: '3rem'}}>
      <div className="container">
        <div className="row">
          <div className="col-lg-3"></div>
          <div className="col-lg-6">
            <div className="row">
            <div style={{display: 'flex'}}>
            <div className="col-lg-6">
              <img src={UserImg} alt="user-img" className="user-img"/>
            </div>
            <div className="col-lg-6">
              <UserProfileForm/>
            </div>
            </div>
            </div>
          </div>
          <div className="col-lg-3"></div>
        </div>
      </div>
    </section>
    </>
  );
}

export default UserProfile;