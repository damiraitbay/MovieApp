import PageWrapper from "../components/PageWrapper";
import { Link } from "react-router-dom";


export default function Home() {
return (
<PageWrapper>
<h1>Welcome to My React Website</h1>
<p>This is the homepage. You can browse articles below to see dynamic routing in action.</p>
<Link to="/articles" style={{ color: '#4f46e5', fontWeight: 'bold', textDecoration: 'underline' }}>
Go to Articles
</Link>
</PageWrapper>
);
}