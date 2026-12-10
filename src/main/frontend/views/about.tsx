import { Link } from "react-router";

export default function AboutView() {
  return (
    <div style={{ padding: "1rem" }}>
      <h1>About</h1>
      <p>This app is built with Vaadin Hilla, React, and Java 25.</p>
      <Link to="/">← Back to Home</Link>
    </div>
  );
}