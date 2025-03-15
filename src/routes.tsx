
import { useRoutes } from "react-router-dom";
import LandingPage from "./pages/Landing";
import UserProfile from "./pages/user_profile/UserProfile";
import Navbar from "./layouts/Navbar";
import DashBoard from "./pages/DashBoard";

const AppRouter = () => {
  return useRoutes([
    {
      path: "/", element: <Navbar/>,
      children: [
        {
          path: "/", element: <LandingPage/>
        },{
          path: "user-profile", element: <UserProfile/>
        },{
          path: "dashboard", element: <DashBoard/>
        }
      ]
    }
  ]
  );
}

export default AppRouter;