
import axios from "axios";
import {SignUpUser, SignInUser, UserProfile, BlogPost} from "../types"

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})


export const createAccount = async (params: SignUpUser) => {
  return api.post("/signup", {user: params})
}

export const SignInAccount = async(params: SignInUser) => {
  return api.post("/login", {user: params})
}

export const SignOutAccount = async(token: string | null) => {
  console.log(token);
  return api.delete("/logout",{
    headers: {Authorization: `Bearer ${token}`.trim()},
  } )
}

export const getUserProfile = async(token: string | null) => {
  return api.get("/api/user_profile", {
    headers: {Authorization: `Bearer ${token}`.trim()}
  })
}

export const updateUserProfile = async(token: string | null, params: UserProfile) => {
  return api.patch("api/update_user_profile", {user: params},{headers: {Authorization: `Bearer ${token}`.trim()}})
}

export const getCategoryList = async (token: string | null) => {
  return api.get("/api/category_lists", {headers: {Authorization: `Bearer ${token}`.trim()}})
}

export const saveNewBlogPost = async (token: string | null, params: BlogPost) => {
  return api.post("/api/blog_posts", {blog_post: params}, {headers: {Authorization: `Bearer ${token}`.trim()}})
}

export const getBlogList = async (token :string | null) => {
  return api.get("api/blog_posts", {headers: {Authorization: `Bearer ${token}`.trim()}})
}

export const getBlogPost = async (token: string | null, id: string | undefined) => {
  return api.get(`api/blog_posts/${id}`, {headers: {Authorization: `Bearer ${token}`.trim()}})
}

