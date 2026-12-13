import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav>
            <h2>Navbar</h2>

            <Link to="/">Home</Link>{" "}
            <Link to="/abc">About</Link>{" "}
            <Link to="/login">Login</Link>{" "}
            <Link to="/signup">Signup</Link>
        </nav>
    );
};

export default Navbar;