import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import SchoolIcon from "@mui/icons-material/School";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";


import "./styles/Navbar.css";

function Navbar({ userId, setUserId }) {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const logout = () => {
        localStorage.removeItem("userId");
        setUserId(null);
        alert("Uspešno ste se odjavili!");
        navigate("/login");
    };
    const handleNavClick = () => {
        setMenuOpen(false);
    };
    return (
        <div className="navbar">
            <div className="navbar-container">

                {/* LOGO / HOME */}
                <Link className="nav-link" to="/" onClick={handleNavClick}>
                    <HomeIcon />
                    <span>Početna</span>
                </Link>

                {/* DESKTOP MENU */}
                <div className="nav-links-desktop">
                    {userId && (
                        <Link className="nav-link" to="/admin">
                            <AddCircleIcon />
                            <span>Dodaj kurs</span>
                        </Link>
                    )}

                    <Link className="nav-link" to="/courses">
                        <SchoolIcon />
                        <span>Kursevi</span>
                    </Link>

                    {!userId ? (
                        <Link className="nav-link" to="/login">
                            <LoginIcon />
                            <span>Login</span>
                        </Link>
                    ) : (
                        <>
                            <span className="user-info">
                                <PersonIcon />
                                Ulogovan
                            </span>

                            <span className="nav-link logout" onClick={logout}>
                                <LogoutIcon />
                                Logout
                            </span>
                        </>
                    )}
                </div>

                {/* HAMBURGER */}
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <CloseIcon /> : <MenuIcon />}
                </div>

            </div>

            {/* MOBILE MENU */}
            <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

                {userId && (
                    <Link to="/admin" onClick={handleNavClick}>
                        <AddCircleIcon /> Dodaj kurs
                    </Link>
                )}

                <Link to="/courses" onClick={handleNavClick}>
                    <SchoolIcon /> Kursevi
                </Link>

                {!userId ? (
                    <Link to="/login" onClick={handleNavClick}>
                        <LoginIcon /> Login
                    </Link>
                ) : (
                    <>
                        <span className="mobile-user">
                            <PersonIcon /> Ulogovan
                        </span>

                        <span onClick={logout}>
                            <LogoutIcon /> Logout
                        </span>
                    </>
                )}

            </div>
        </div>
    );
}

export default Navbar;