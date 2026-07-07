import {BrowserRouter, Route,Routes} from "react-router-dom";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


export default function App(){
    return(
        <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/" element={<Users/>}/>
             <Route path="/products" element={<Products/>}/>
              <Route path="/orders" element={<Orders/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
    );
}