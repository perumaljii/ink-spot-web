import {z} from "zod";

export const signUpFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid Email"),
  password: z.string().min(8, "Password Should be min 8 Character").nonempty("Password is required"),
  password_confirmation: z.string().min(8, "Password Should be min 8 Character").nonempty("Password is required")
}).refine((data) => data.password === data.password_confirmation,{
  message: "Passwords don't match",
  path: ["password_confirmation"],
});

export const signInFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid Email"),
  password: z.string().nonempty("Password is required")
});


export const userProfileFormSchema = z.object({
  first_name: z.preprocess((val) => val ?? "", z.string().min(1, "First name is required")),
  last_name: z.preprocess((val) => val ?? "", z.string().min(1, "Last name is required")),
  email: z.preprocess((val) => val ?? "", z.string().min(1, "email is required").email("Invalid Email")),
  nick_name: z.preprocess((val) => val ?? "", z.string().min(1, "Nick name is required"))
});