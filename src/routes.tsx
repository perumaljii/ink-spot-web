
import { useRoutes } from "react-router-dom";
import Home from "./pages/Home";
import UserProfile from "./pages/user_profile/UserProfile";
import Navbar from "./layouts/Navbar";

const AppRouter = () => {
  return useRoutes([
    {
      path: "/", element: <Navbar/>,
      children: [
        {
          path: "/", element: <Home/>
        },{
          path: "user-profile", element: <UserProfile/>
        }
      ]
    }
  ]
  );
}

export default AppRouter;