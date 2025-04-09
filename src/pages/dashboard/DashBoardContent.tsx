
import BlogList from "./BlogList";
import DashBoardRightContent from "./DashBoardRightContent";

const DashBoard: React.FC = () => {

  const dashBoardHeader = ["For you", "Following", "Featured", "Java", "Ruby on Rails", "Python", "Javascript", "Html"];
  
  return(
    <>
    <section className="dashboard-section" style={{marginTop: '2rem'}}>
      <div className="container">
        <div className="row">
          <div className="col-lg-1"></div>
          <div className="col-lg-7" style={{height: '80vh', overflowY: 'auto', scrollbarWidth:'none'}}>
            <ul className="dashboard-header sticky top-0 z-50 bg-white">
              {dashBoardHeader.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
            <div className="blog-lists">
              <BlogList/>
              <BlogList/>
              <BlogList/>
              <BlogList/>
              <BlogList/>
            </div>
          </div>
          <div className="col-lg-1"></div>
          <div className="col-lg-3">
            <DashBoardRightContent/>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}


export default DashBoard;