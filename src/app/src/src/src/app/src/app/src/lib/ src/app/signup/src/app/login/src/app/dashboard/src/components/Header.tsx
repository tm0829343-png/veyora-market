import Link from "next/link";

export default function Header() {
  return (
    <header style={{
      padding: "20px",
      background: "#172554",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h2>Veyora Market</h2>

      <nav style={{ display: "flex", gap: "15px" }}>
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/signup">Sign Up</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}
