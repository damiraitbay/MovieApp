import PageWrapper from "../components/PageWrapper";


export default function Dashboard() {
return (
<PageWrapper>
<h1>Dashboard</h1>
<p>This is a protected dashboard where users can manage their personal content and settings.</p>
<div className="grid grid-2">
<div className="page-wrapper">Analytics Panel</div>
<div className="page-wrapper">User Management</div>
<div className="page-wrapper">Content Moderation</div>
<div className="page-wrapper">System Settings</div>
</div>
</PageWrapper>
);
}