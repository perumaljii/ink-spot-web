
import { useEffect, useState } from "react";
import BlogList from "./BlogList";
import DashBoardRightContent from "./DashBoardRightContent";
import { getCategoryList, getBlogList } from "@/services/api";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";
import { BlogPostList, BlogPostSummary } from "@/types";
import { Link } from "react-router-dom";

const DashBoard: React.FC = () => {

  const dispatch = useDispatch<AppDispatch>();
  const authToken = useSelector((state: RootState)  => state.auth.token);
  const headerInitialiData = [{name: "For you"}, {name: "Following"}];
  
  const [categoryList, setCategoryList] = useState<{id: number, name: string}[]>([]);
  const [blogList, setBlogList] = useState<BlogPostSummary[]>([]);

  const fetchCategoryList = async () => {
    try{
      const response = await getCategoryList(authToken);
      if(response.status === 200 || response.status === 201){
        setCategoryList(response.data);
      }
    }catch(error: unknown){
      if(error instanceof Error){
        if(error.message.includes("401")){
          dispatch(logout());
        }else{
          console.log("Something Went Wrong");
        }
      }
    }
  }

  const parseDomElement = (content: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');
    const nodes = Array.from(doc.body.childNodes).slice(1, 3); // get first 3 nodes and omit first node
    const plainText = nodes.map((node) => node.textContent?.trim()).filter((text) => text).join(" ");
    return plainText;
  }


  const fetchBlogList = async () => {
    try{
      const response = await getBlogList(authToken);
      const blogListSummary: BlogPostSummary[] = [];

      response.data.data.forEach((responseData: BlogPostList) => {
        const blogSummary = parseDomElement(responseData.attributes.content);
        blogListSummary.push({blog_post: {blog_id: responseData.attributes.id, blog_title: responseData.attributes.title, blog_summary: blogSummary, created_at: responseData.attributes.created_at, created_by: responseData.attributes.created_by }})
      })
      setBlogList(blogListSummary);
    }catch(error: unknown){
      if(error instanceof Error){
        if(error.message.includes("401")){
          dispatch(logout());
        }else{
          console.log(error);
        }
      }
    }
  }



  useEffect(() => {
    fetchCategoryList();
    fetchBlogList();
  }, [])
  
  return(
    <>
    <section className="dashboard-section" style={{marginTop: '2rem'}}>
      <div className="container">
        <div className="row">
          <div className="col-lg-1"></div>
          <div className="col-lg-7" style={{height: '80vh', overflowY: 'auto', scrollbarWidth:'none'}}>
            <ul className="dashboard-header sticky top-0 z-50 bg-white">
              {headerInitialiData.map((item, index)=> <li key={index}>{item.name}</li> )}
              {categoryList.map((item, index) => <li key={index}>{item.name}</li>)}
            </ul>
            <div className="blog-lists"> 
             { blogList.map((post) => 
                <Link key={post.blog_post.blog_id}  to={`/blog/${post.blog_post.blog_id}`} style={{textDecoration: 'none', color: 'inherit'}}>
                <BlogList key = {post.blog_post.blog_id} blog_post={post.blog_post}/>
                </Link>
              )}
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