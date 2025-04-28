import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {SignInAccount} from "../../services/api"
import {signInFormSchema } from "@/schemas/formSchema";
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux";
import {login} from "../../redux/slices/authSlice"
import { AppDispatch } from "@/redux/store";
import {toast} from "sonner"


const SignInForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const {register, handleSubmit, formState: {errors}} = useForm<formType>({
    resolver: zodResolver(signInFormSchema)
  })

  type formType = Zod.infer<typeof signInFormSchema>;

  const onSubmit = async (data: formType) => {
    try{
      const response = await SignInAccount(data);
      if(response?.status === 200 || response?.status === 201){
        const authHeader = response.headers.authorization;
        if(authHeader && authHeader.startsWith("Bearer ")){
          const authToken = authHeader.split(" ")[1];
          dispatch(login({authtoken: authToken}));
          navigate("/dashboard");
          toast.success("Login successfully!");
        }
      }
    }catch(error: unknown){
      if(error instanceof Error){
        if(error.message.includes('401')){
          toast.error("Invalid Email or Password!")
        }
      }else{
        console.log("An unknown error occurred");
      }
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
      <button type="submit" className="btn-primary">SignIn</button>
  </form>
  );
}


export default SignInForm;