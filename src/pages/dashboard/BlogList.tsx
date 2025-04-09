import contentImg from "../../assets/images/dev.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark } from "@fortawesome/free-regular-svg-icons";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";

const BlogList: React.FC = () => {
  return(
    <>
    <div className="blog-list-content">
      <div>
        <p>created by Perumaljii</p>
        <h3 className="blog-title">Unlocking Hidden Gems in Active Admin for Ruby on Rails</h3>
        <p style={{color: '#5A5A5A'}}>Active Admin is a powerful tool for building elegant backends for Ruby on Rails applications. While its primary features like resource management and dashboards are well-known,</p>
        <div style={{display: 'flex', justifyContent: 'space-between', color: '#5A5A5A'}}>
          <div>
            <p>Dec 27, 2024</p>
          </div>
          <div>
            <FontAwesomeIcon icon={faBookmark} style={{marginRight: '20px'}}/>
            <FontAwesomeIcon icon={faEllipsis}/>
          </div>
        </div>
      </div>
      <div>
        <div className="image-box">
          <img src={contentImg} alt="blog-img"/>
        </div>
      </div>
    </div>
    </>
  )
}

export default BlogList;