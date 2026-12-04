import { Link,Outlet } from "react-router";
function Navbar(){
    return(<nav className="navbar">
        <h2>Student portal</h2>
        <div>
            <Link to="/">Home</Link>
            <Link to="/Student">About</Link>
            <Link to="/Login" ></Link>

        </div>
        </nav>);
}