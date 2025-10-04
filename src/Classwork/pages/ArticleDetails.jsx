import { useParams, Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";


const articleContent = {
1: "This is the content for React Basics. Learn components, props, and state.",
2: "This article explains how to protect routes using React Router DOM and auth checks.",
3: "Dynamic routing allows you to navigate to pages like /articles/:id and render specific content.",
4: "Here we explain how to add animations to your React components using Framer Motion or CSS transitions.",
};


export default function ArticleDetails() {
const { id } = useParams();
const content = articleContent[id];


if (!content) {
return (
<PageWrapper>
<h1>Article not found</h1>
<Link to="/articles">Back to Articles</Link>
</PageWrapper>
);
}


return (
<PageWrapper>
<h1>Article {id}</h1>
<p>{content}</p>
<Link to="/articles" style={{ color: "#4f46e5", fontWeight: "bold" }}>
Back to Articles
</Link>
</PageWrapper>
);
}