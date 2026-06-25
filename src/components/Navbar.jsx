import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {

    return (

        <nav className="navbar">

            <div className="logo">

                <Link to="/">
                    EcomShop
                </Link>

            </div>

            <ul className="nav-links">

                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <Link to="/products">Products</Link>
                </li>

                {user && (

                    <li>
                        <Link to="/orders">Orders</Link>
                    </li>

                )}

            </ul>

            <div className="nav-right">

                {!user ? (

                    <>

                        <Link className="login-btn" to="/login">
                            Login
                        </Link>

                        <Link className="signup-btn" to="/signup">
                            Signup
                        </Link>

                    </>

                ) : (

                    <>

                        <span className="username">
                            Hi, {user.name}
                        </span>

                        <button
                            className="logout-btn"
                            onClick={onLogout}
                        >
                            Logout
                        </button>

                    </>

                )}

            </div>

        </nav>

    );

}

export default Navbar;