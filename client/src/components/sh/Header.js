import '../../App.css';

import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../app/useAuth"; // הנתיב לפונקציית useAuth שלך
// import { Menubar } from 'primereact/menubar';
import { clearToken } from "../../app/authSlice"
import { useSelector, useDispatch } from "react-redux"




const Header = () => {
  const [user] = useAuth(); // פענוח מהטוקן
  const { isUserLoggedIn } = useSelector((state) => state.auth)
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(clearToken());
    navigate("/user/login");
  };
  return (
    <div>
      <nav>
        < NavLink to="/" end>home</NavLink>
        {!isUserLoggedIn && < NavLink to="/user/login" end>login</NavLink>}
        {isUserLoggedIn && <a onClick={handleLogout}>logout</a>}
        <NavLink to="/product/user" end>מוצרים</NavLink>
        {/* <NavLink to="/product/user/shoppingcart" end>סל קניות</NavLink> */}
        {user?.rolse === "Admin" && (
          <>
            <NavLink to="/product" end>מחיקה עדכון והוספת מוצר</NavLink>
            {/* <NavLink to="/product/add" end>הוספת מוצר</NavLink> */}
          </>
        )}
      </nav>
    </div>
  );
};

export default Header;
