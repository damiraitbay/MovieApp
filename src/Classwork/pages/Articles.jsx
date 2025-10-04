import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";


const articles = [
{ id: 1, title: "React Basics" },
{ id: 2, title: "Using Protected Routes" },
{ id: 3, title: "Dynamic Routing in React" },
{ id: 4, title: "Animating Components" },
];


export default function Articles() {
return (
<PageWrapper>
<h1>Articles</h1>
<p>Click on an article to view its details.</p>
<ul>
{articles.map((article) => (
<li key={article.id} style={{ marginBottom: "10px" }}>
<Link to={`/articles/${article.id}`} style={{ color: "#4f46e5", fontWeight: "bold" }}>
{article.title}
</Link>
</li>
))}
</ul>
</PageWrapper>
);
}