
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCameraRetro,faSearch } from "@fortawesome/free-solid-svg-icons";
import { Outlet } from "react-router-dom";

const Navbar: React.FC = () => {
  return(
    <>
    <section className="nav-bar-section">
      <div className="nav-bar">
        <div style={{margin: '15px'}}>
        <FontAwesomeIcon icon={faCameraRetro} className="logo"/>
        </div>
        <div className="search-box">
          <input type="text" placeholder="search here...."/>
          <FontAwesomeIcon icon={faSearch} style={{position: 'absolute', top: '10px', right: '10px'}}/>
        </div>
      </div>
    </section>
    <Outlet/>
    </>
  );
}

export default Navbar;