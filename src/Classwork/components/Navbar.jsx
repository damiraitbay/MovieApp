import { Link } from "react-router-dom";


export default function Navbar({ isAuth, setIsAuth }) {
return (
<nav className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
<div className="flex gap-4 font-medium">
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/articles">Dynamic</Link>
{isAuth && <Link to="/dashboard">Dashboard</Link>}
{isAuth && <Link to="/profile">Profile</Link>}
</div>
<button
onClick={() => setIsAuth(!isAuth)}
className="bg-white text-blue-600 px-3 py-1 rounded-lg shadow hover:bg-gray-100 transition"
>
{isAuth ? "Logout" : "Login"}
</button>
</nav>
);
}