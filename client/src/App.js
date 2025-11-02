import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserLoginComponent from './components/UserLoginComponent';
import UserRegisterComponet from './components/UserRegisterComponet';
import GetProductcomponent from "./components/GetProductcomponent";
import AddUpdateComponent from './components/AddUpdateComponent';
import AddToCartComponent from "./components/AddToCartComponent";
import GetCartComponent from "./components/GetCartComponent";
import Layout from "./components/sh/Layout";
import Home from './components/Home';
// import Logout from "./components/Logout";
// import { clearToken } from "./app/authSlice";


function App() {
  // const [clearToken] = clearToken(); // פענוח מהטוקן

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route path='/' element={<Home />} />

          <Route path='/user/login' element={<UserLoginComponent />} />
          <Route path='/user/register' element={<UserRegisterComponet />} />

          {/* // לעשות יציאה */}
          {/* // וגם אם נכנסצ אל תציג את הלוגין הרגיסטר */}
          <Route path='/product' element={< GetProductcomponent />} />
          <Route path='/product/add' element={< AddUpdateComponent />} />
          <Route path="/product/update/:id" element={<AddUpdateComponent />} />
          <Route path="/product/user" element={<AddToCartComponent />} />
          <Route path="/product/user/shoppingcart" element={<GetCartComponent />} />
          {/* // מנהל */}

          <Route path='/product' element={< GetProductcomponent />} />
          <Route path='/product/add' element={< AddUpdateComponent />} />
          <Route path="/product/update/:id" element={<AddUpdateComponent />} />
        </Route>
      </Routes>
    </Router>
  );
}


export default App;
