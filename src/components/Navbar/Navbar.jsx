import { use } from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css';
import { AuthContext } from '../../context/AuthContext/AuthContext';
const Navbar = () => {
    const { user, signOutUser } = use(AuthContext)

    const handleSignOut = () => {
        signOutUser()
            .then(() => {

            })
            .catch(error => {
                console.log(error)
            });


    }

    const links = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/login">Login</NavLink></li>
        <li><NavLink to="/register">Register</NavLink></li>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>

        {
            user && <>

                <li><NavLink to="/education">Education</NavLink></li>
                <li><NavLink to="/skill">Skill</NavLink></li>
                <li><NavLink to="/contact">Contact</NavLink></li>
                <li><NavLink to="/previous_job">Previous Job</NavLink></li>
                
                

            </>
        }
    </>
    return (
        
        <div className="nav-glass navbar bg-[#0A192F] shadow-sm">
                <div className=" navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn bg-[#3730A3] text-white hover:bg-[#312e81] lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-[#0A192F] rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                   
                    <div>
                    <span className="btn btn-ghost text-xl bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        𝐢𝐒𝐌𝐀𝐈𝐋
                    </span>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    {user ?
                        <a onClick={handleSignOut} className="btn bg-[#3730A3] text-white hover:bg-[#312e81]">Sign Out</a>
                        : <Link className="btn bg-[#3730A3] text-white hover:bg-[#312e81]" to="/login">Login</Link>}
                </div>

            </div>

    );
};

export default Navbar;