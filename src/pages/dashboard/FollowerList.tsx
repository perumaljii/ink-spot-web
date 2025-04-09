import followImg1 from "../../assets/images/f_1.jpg";



const FollowerList: React.FC = () => {
  return(
    <>
    <div className="followers-list">
      <div style={{display: 'flex'}}>
        <div>
          <img  className = "follow-img" src={followImg1} alt="follow-1"/>
        </div>
        <div style={{display: 'flex'}}>
          <div>
          <p style={{fontWeight: 'bold', marginBottom: '0'}}>Lindsay Brunnock</p>
          <p className="follow-dis">Software Enginner, worked at google</p>
          </div>
          <div>
            <button className="follow-btn">follow</button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default FollowerList;