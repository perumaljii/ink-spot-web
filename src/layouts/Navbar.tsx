
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faSearch } from "@fortawesome/free-solid-svg-icons";
import { Outlet, useNavigate } from "react-router-dom";
import ProfileImg from "../assets/images/profile.jpg";
import { faBell, faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/slices/authSlice";
import { AppDispatch } from "@/redux/store";
import { RootState } from "@/redux/store";
import { SignOutAccount } from "@/services/api";
import { Toaster } from "@/components/ui/sonner"
import {toast} from  "sonner";
import { Link } from "react-router-dom";


const Navbar: React.FC = () => {

  const navigate = useNavigate();
  const token = useSelector((state: RootState) => state.auth.token);

  const dispatch = useDispatch<AppDispatch>();

  const handleNavigate = (path: string) => {
    navigate(path)
  }

  const handleLogOut = async() => {
    try{
      const response = await SignOutAccount(token);
      if(response?.status == 200 || response?.status == 201){
        dispatch(logout());
        handleNavigate("/");
        toast.success("Logout successfully!");
      }
    }
    catch{
      toast.error("Something Went Wrong!");
    } 
  }

  
  return(
    <>
    <section className="nav-bar-section">
      <div className="nav-bar">
        <div style={{margin: '5px', marginLeft:'2rem', position: 'relative'}}>
          <Link to="/dashboard"><h5>Ink Spot</h5></Link>
          <input type="text" placeholder="search...."/>
          <FontAwesomeIcon icon={faSearch} style={{position: 'absolute', top: '13px', right: '10px', left: '8rem', color:'#cccccd'}}/>
        </div>
        <div className="right-nav-cont">
          <Link to="/new-story"><FontAwesomeIcon icon={faPenToSquare} className="nav-right-icon"/>Write</Link>
          <FontAwesomeIcon icon={faBell} className="nav-right-icon2"/>
          <DropdownMenu>
            <DropdownMenuTrigger><img src={ProfileImg} alt="profile-img" className="profile-img"/></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => {handleNavigate("/user-profile")}}>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLogOut()}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </section>
    <Outlet/>
    <Toaster richColors position="top-center"/>
    </>
  );
}

export default Navbar;