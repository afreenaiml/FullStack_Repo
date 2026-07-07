import { Link } from "react-router-dom";
import logo from "../assets/images.png";

export default function Navbar() {
    return (
        <nav className="bg-blue-400 text-white px-8 py-4 flex justify-between items-center">

            <div className="flex items-center gap-3">
                <img
                    src={logo}
                    alt="Logo"
                    className="w-10 h-10 rounded-full"
                />

                <h1 className="text-2xl font-bold">
                    Inventory System
                </h1>
            </div>

            <div className="flex gap-6">
                <Link to="/">Users</Link>
                <Link to="/products">Products</Link>
                <Link to="/orders">Orders</Link>
            </div>

        </nav>
    );
}