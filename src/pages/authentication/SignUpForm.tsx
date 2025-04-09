import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {createAccount} from "../../services/api"
import { signUpFormSchema} from "@/schemas/formSchema";
import { useNavigate } from "react-router-dom";
import {toast} from "sonner";
import { useDispatch } from "react-redux";
import { login } from "@/redux/slices/authSlice";

const SignUpForm :React.FC = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  type formType = Zod.infer<typeof signUpFormSchema>;

  const {register, handleSubmit, formState: {errors}} = useForm<formType>({
    resolver: zodResolver(signUpFormSchema)
  })

  const onSubmit = (async (data: formType) => {
    try{
      const response = await createAccount(data);
      if(response?.status == 200 || response?.status == 201){
        const authHeader = response.headers.authorization;
        if(authHeader && authHeader.startsWith("Bearer ")){
          const authToken = authHeader.split(" ")[1];
          dispatch(login({authtoken: authToken}));
        }
        navigate("/dashboard");
        toast.success("Account Created Successfully!");
      }
    }catch{
      toast.error("Something Went Wrong!");
    }
  })

  return(

      <form onSubmit={handleSubmit(onSubmit)} className="login-form">
        <label htmlFor="email">Email</label>
        <input {...register("email")}/>
        {errors.email && <p className="error-msg">{errors.email.message}</p>}

        <label htmlFor="password">Password</label>
        <input type = "password" {...register("password")}/>
        {errors.password && <p className="error-msg">{errors.password.message}</p>}
        
        <label htmlFor="password">Confirm Password</label>
        <input type="password" {...register("password_confirmation")}/>{errors.password_confirmation && <p className="error-msg">{errors.password_confirmation.message}</p>}

        <a href="">Forget Password?</a>
        <button type="submit" className="btn-sign-in">SignUp</button>

    </form>
  )
}

export default SignUpForm;