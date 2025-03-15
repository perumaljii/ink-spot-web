import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {SignInAccount} from "../../services/api"
import {signInFormSchema } from "@/schemas/formSchema";
import { useNavigate } from "react-router-dom";


const SignInForm: React.FC = () => {
  const navigate = useNavigate();

  const {register, handleSubmit, formState: {errors}} = useForm<formType>({
    resolver: zodResolver(signInFormSchema)
  })

  type formType = Zod.infer<typeof signInFormSchema>;

  const onSubmit = async (data: formType) => {
    try{
      const response = await SignInAccount(data);
      if(response?.status === 200 || response?.status === 201){
        navigate("/dashboard");
      }
    }catch(error: any){
      console.log(error.message);
    } 
  }

  return(
    <form onSubmit={handleSubmit(onSubmit)} className="login-form">
      <label htmlFor="email">Email</label>
      <input {...register("email")}/>
      {errors.email && <p className="error-msg">{errors.email.message}</p>}

      <label htmlFor="password">Password</label>
      <input type = "password" {...register("password")}/>
      {errors.password && <p className="error-msg">{errors.password.message}</p>}
      <a href="">Forget Password?</a>
      <button type="submit" className="btn-sign-in">SignIn</button>
  </form>
  );
}


export default SignInForm;