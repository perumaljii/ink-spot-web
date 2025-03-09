import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UserProfile from "./pages/UserProfile";
import Navbar from "./layouts/Navbar";


const AppRouter: React.FC = () => {
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Navbar/>}>
          <Route index element={<Home/>}/>
          <Route path="user-profile" element={<UserProfile/>}/>
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;