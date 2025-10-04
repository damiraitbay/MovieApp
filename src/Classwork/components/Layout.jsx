import Navbar from "./Navbar";
import Footer from "./Footer";


export default function Layout({ children, isAuth, setIsAuth }) {
return (
<div className="flex flex-col min-h-screen">
<Navbar isAuth={isAuth} setIsAuth={setIsAuth} />
<main className="flex-1 p-6 bg-gray-50">{children}</main>
<Footer />
</div>
);
}