import React from "react";
import { Link, Links } from "react-router";
import logo from "../../assets/logo.png";

const NavBar = () => {


    return (
        <div className="navbar bg-base-100 shadow-md px-4 sm:px-6 sticky top-0 z-50 flex justify-between items-center flex-wrap">
            {/* Left */}
            <div className="flex items-center gap-2">
                <img src={logo} alt="logo" className="w-8 h-8" />
                <Link
                    to="/"
                    className="text-xl sm:text-2xl font-bold text-blue-600 hover:text-blue-600 transition-colors"
                >
                    HERO.IO
                </Link>
            </div>

            {/* Center (visible on large screens) */}
            <div className="hidden lg:flex flex-1 justify-center">
                <ul className="flex gap-6 font-medium">
                    <li>
                        <Link to="/" className="hover:text-blue-500 transition-colors">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/AllApps" className="hover:text-blue-500 transition-colors">
                            Apps
                        </Link>
                    </li>
                    <li>
                        <Link to="/installation" className="hover:text-blue-500 transition-colors">
                            Installation
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Right */}
            <div>
                <Link to="https://github.com/mahib2121">
                    <button className="btn btn-sm bg-blue-500 hover:bg-green-600 text-white rounded-lg">
                        Contribute
                    </button>
                </Link>
                <Link to='/login'>
                    <button className="btn btn-sm bg-blue-500 hover:bg-green-600 text-white rounded-lg">
                        Login
                    </button>
                </Link>

                <Link to='/register'>
                    <button className="btn btn-sm bg-blue-500 hover:bg-green-600 text-white rounded-lg">
                        Regsiter
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default NavBar;
