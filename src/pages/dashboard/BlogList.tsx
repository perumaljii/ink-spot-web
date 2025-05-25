import contentImg from "../../assets/images/dev.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark } from "@fortawesome/free-regular-svg-icons";
import { faEllipsis } from "@fortawesome/free-solid-svg-icons";
import { BlogPostSummary } from "@/types";
import * as React from "react";

const BlogList: React.FC<BlogPostSummary> = ({blog_post}) => {
  return(
    <>
    <div className="blog-list-content">
      <div>
        <p>created by Perumaljii</p>
        <h3 className="blog-title">{blog_post.blog_title}</h3>
        <p style={{color: '#5A5A5A'}}>{blog_post.blog_summary}</p>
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

export default React.memo(BlogList);