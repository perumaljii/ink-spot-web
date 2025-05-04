import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {Popover,PopoverContent,PopoverTrigger} from "@/components/ui/popover"
import { useEffect, useState } from "react"
import { UserProfile } from "@/types"
import { getUserProfile, updateUserProfile } from "@/services/api"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/redux/store"
import { zodResolver } from "@hookform/resolvers/zod"
import { userProfileFormSchema } from "@/schemas/formSchema"
import { useForm } from "react-hook-form"
import { logout } from "@/redux/slices/authSlice"
import { toast } from "sonner"


const UserProfileForm: React.FC = () => {
  const [date, setDate] = React.useState<Date>();
  const authToken = useSelector((state: RootState) => state.auth.token);
  const dispatch = useDispatch<AppDispatch>();
  const [UserProfileData, setuserProfileData]  = useState<UserProfile>({
    first_name: "",
    last_name: "",
    email: "",
    nick_name: "",
    dob: undefined
  });

  type formType = Zod.infer<typeof userProfileFormSchema>;

  const {register, handleSubmit, reset, formState: {errors}} = useForm<formType>({
    resolver: zodResolver(userProfileFormSchema)
  })

  const fetchUserProfileData = async () => {
    try{
      const response = await getUserProfile(authToken);
      if(response?.status === 200 || response.status === 201){
        setuserProfileData(response.data.data.attributes);
        setDate(response.data.data.attributes.dob);
        reset(response.data.data.attributes);
      }else{
        console.log("api error: while fecting user profile data");
      }
    }catch(error: unknown){
      if(error instanceof Error){
        if(error.message.includes("401")){
          dispatch(logout());
          console.log(authToken);
        }else{
          console.log("Something Went Wrong");
        }
      }else{
        console.log("error while fetching user profile data ");
      }
    }
  }

  useEffect(() => {
    fetchUserProfileData();
  }, [])




  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setuserProfileData((prev) => ({...prev, [name]: value}));
  }


  const handleUserProfileUpdate = (async (data: formType) => {
    const updatedData = {...data, dob: date};
    try{
      const response = await updateUserProfile(authToken, updatedData);
      if(response?.status === 200 || response?.status === 201){
        setuserProfileData(response.data.data.attributes);
        setDate(response.data.data.attributes.dob);
        reset(response.data.data.attributes);
        toast.success("UserProfile Updated Successfully!");
      }
    }catch{
      toast.error("Something Went Wrong!");
    }
  })

  return(
    <>
    <div className="user-profile-form">
      <form onSubmit={handleSubmit(handleUserProfileUpdate)}>
        <div className="user-profile-in-form">
          <label htmlFor="first_name">First Name</label>
          <input {...register("first_name")} value={UserProfileData?.first_name || ""} onChange={handleOnChange}/>
          {errors.first_name && <p className="error-msg">{errors.first_name.message}</p>}
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="last_name">Last Name</label>
          <input {...register("last_name")} value={UserProfileData?.last_name || ""} onChange={handleOnChange}/>
          {errors.last_name && <p className="error-msg">{errors.last_name.message}</p>}
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="email">Email</label>
          <input {...register("email")} value={UserProfileData?.email || ""} onChange={handleOnChange}/>
          {errors.email && <p className="error-msg">{errors.email.message}</p>}
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="dob">Date Of Birth</label>
          <div style={{marginTop: '2rem'}}>
          <Popover>
            <PopoverTrigger asChild>
              <Button
              variant={"outline"}
              className={cn(
                "w-[280px] justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate}initialFocus/>
            </PopoverContent>
          </Popover>
          </div>
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="nick_name">Nick Name</label>
          <input {...register("nick_name")} value={UserProfileData?.nick_name || ""} onChange={handleOnChange}/>
          {errors.nick_name && <p className="error-msg">{errors.nick_name.message}</p>}
        </div>
        <div className="user-profile-in-form">
          <button type="submit" className="update-profile-btn">Update Profile</button>
        </div> 
      </form>
    </div>
    </>
  );
}

export default UserProfileForm;