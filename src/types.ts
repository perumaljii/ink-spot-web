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
  category_id: number,
  content: string,
  title: string,
  status: number
}