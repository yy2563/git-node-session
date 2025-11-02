import {Outlet } from "react-router-dom";

import '../Home.css';
import Home from "../Home";
import Header from "./Header";
const Layout = () => {
    
    return (<div>
        <Header />
        {/* <Home/> */}
        <Outlet />
    </div>
    )
}
export default Layout