export interface SignUpUser{
  email: string;
  password: string;
  password_confirmation: string;
}

export interface SignInUser{
  email: string,
  password: string
}

export interface UserProfile{
  first_name: string | null,
  last_name: string | null,
  email: string | null,
  nick_name: string | null,
  dob: Date | undefined
}

export interface Category{
  id: number,
  name: string
}

export interface BlogPost{
  id: number,
  category_id: number,
  content: string,
  title: string,
  status: number,
  created_at: string | null
}

export interface BlogPostList{
  attributes: {
    id: number,
    user_id: number,
    category_id: number,
    title: string | null,
    content: string,
    status: string,
    created_at: string,
    created_by: string,
  }
}

export interface BlogPostSummary{
 blog_post:{
  blog_id: number,
  blog_title: string | null,
  blog_summary: string,
  created_at: string,
  created_by: string,

 };
}
