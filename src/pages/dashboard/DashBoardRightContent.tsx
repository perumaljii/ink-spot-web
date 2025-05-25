import FollowerList from "./FollowerList";
import { Link } from "react-router-dom";

const DashBoardRightContent: React.FC = () =>{
  const rightCard1 = ["New writer FAQ", "Expert writing advice", "Grow your readership"];

  return(
    <>
    <div className="dashboard-right-con" style={{marginTop: '1rem'}}>
      <div className="dashboard-right-card1">
        <h6 style={{fontWeight: 'bold'}}>Writing on InkSpot</h6>
        <ul style={{marginTop: '1rem'}}>
          {rightCard1.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        <Link to="/new-story" style={{backgroundColor: '#000000', color: '#fff', padding: '10px', paddingRight: '15px', paddingLeft: '15px', borderRadius: '20px', fontSize: '12px', textDecoration: 'none'}}>Start writing</Link>
      </div>
      <div className="dashboard-right-card2">
        <p style={{fontWeight: 'bold'}}>Who to follow</p>
        <FollowerList/>
        <FollowerList/>
        <FollowerList/>
        <p style={{color: '#5A5A5A'}}>See more suggestions</p>
      </div>
    </div>
    </>
  );
}


export default DashBoardRightContent;