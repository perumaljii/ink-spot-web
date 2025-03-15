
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
} from "@/components/ui/dropdown-menu"


const Navbar: React.FC = () => {

  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path)
  }
  
  return(
    <>
    <section className="nav-bar-section">
      <div className="nav-bar">
        <div style={{margin: '5px', marginLeft:'2rem', position: 'relative'}}>
          <h5>Ink Spot</h5>
          <input type="text" placeholder="search...."/>
          <FontAwesomeIcon icon={faSearch} style={{position: 'absolute', top: '13px', right: '10px', left: '8rem', color:'#cccccd'}}/>
        </div>
        <div className="right-nav-cont">
          <FontAwesomeIcon icon={faPenToSquare} className="nav-right-icon"/>
          <p>Write</p>
          <FontAwesomeIcon icon={faBell} className="nav-right-icon"/>
          <DropdownMenu>
            <DropdownMenuTrigger><img src={ProfileImg} alt="profile-img" className="profile-img"/></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => {handleNavigate("/user-profile")}}>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </section>
    <Outlet/>
    </>
  );
}

export default Navbar;