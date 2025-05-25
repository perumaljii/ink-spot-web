
import { useRoutes } from "react-router-dom";
import LoginMainPage from "./pages/authentication/LoginMainPage";
import UserProfile from "./pages/user_profile/UserProfile";
import Navbar from "./layouts/Navbar";
import DashBoard from "./pages/dashboard/DashBoardContent";
import ProtectedRoute from "./ProtectedRoute";
import BlogEditor from "./pages/new_blog/BlogEditor";
import BlogView from "./pages/dashboard/BlogView";

const AppRouter = () => {
  return useRoutes([
    {
      path: '/', element: <Navbar/>,
      children: [
        {path: "/", element: <LoginMainPage/>},

        {path: "/", element: <ProtectedRoute/>,
          children: [
            {path: "user-profile", element: <UserProfile/>},
            {path: "dashboard", element: <DashBoard/>},
            {path: "new-story", element: <BlogEditor/>},
            {path: "/blog/:id", element: <BlogView/>},
          ]

        }
      ]
    }
  ]
  );
}

export default AppRouter;