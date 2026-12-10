import { Link } from "react-router";
import { Button } from "@vaadin/react-components";

export default function HomeView() {
  return (
    <div style={{ padding: "1rem" }}>
      <h1>Home</h1>
      <p>Welcome to my Hilla app.</p>

      {/* Simple text link */}
      <Link to="/about">Go to About</Link>

      {/* Or a Vaadin button that navigates */}
      <div style={{ marginTop: "1rem" }}>
        <Link to="/about">
          <Button theme="primary">About page</Button>
        </Link>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <Link to="/employees">
          <Button theme="primary">Manage employees</Button>
        </Link>
      </div>
    </div>
  );
}