import LoginPage from '@/pages/authentication/LoginPage';
import LandingImg from '../assets/images/landing_page.jpg'

const Home: React.FC = () => {
  return(
    <>
    <section className="home-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <img src={LandingImg} alt='landing-img'/>
          </div>
          <div className='col-lg-1'></div>
          <div className="col-lg-4">
            <p style={{marginTop: '7rem', fontSize: '20px', fontWeight: 'bold'}}>Welcome to oursite...</p>
            <LoginPage/>
          </div>
          <div className='col-lg-1'></div>
        </div>
      </div>
    </section>
    </>
  );
}

export default Home;