import PageWrapper from "../components/PageWrapper";


export default function Profile() {
return (
<PageWrapper>
<h1>Profile</h1>
<p>Manage your account details and view your personal information.</p>
<div className="page-wrapper">
<p><strong>Name:</strong> John Doe</p>
<p><strong>Email:</strong> john@example.com</p>
<p><strong>Role:</strong> Administrator</p>
<p><strong>Membership:</strong> Premium</p>
</div>
</PageWrapper>
);
}