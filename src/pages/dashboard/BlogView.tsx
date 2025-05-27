import { logout } from "@/redux/slices/authSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { getBlogPost } from "@/services/api";
import { BlogPost } from "@/types";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import FollowerList from "./FollowerList";


const BlogView: React.FC = () => {
  const {id} = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const authToken = useSelector((state: RootState) => state.auth.token);
  const [blogPost, setBlogPost]  = useState<BlogPost>(); 

  const fetchBlogPost = async () =>{
    try{
      const response = await getBlogPost(authToken, id);
      if(response.status === 200 || response.status === 201){
        setBlogPost(response.data.data.attributes);
      }
    }catch(error: unknown){
      if(error instanceof Error){
        if(error.message.includes('401')){
          dispatch(logout());
        }else{
          console.log("somthing went wrong...");
        }
      }
    }
  }

  useEffect(() => {
    fetchBlogPost();
  }, [])

  return(
    <div style={{marginTop: '3rem'}}  className="p-4 rounded-md max-w-3xl mx-auto">
      <div className="blog-view-header">
        <FollowerList/>
        <p style={{color:'rgb(90, 90, 90)'}}>{blogPost?.created_at}</p>
      </div>
      <div
        className="p-4 rounded-md max-w-3xl mx-auto mt-2"
        dangerouslySetInnerHTML={{ __html: blogPost?.content || '' }}
      />
    </div>
  )
}

export  default BlogView;