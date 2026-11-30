import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="nav-brand">
          ⚓ ShipYard
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/#all-products">Catalog</Link>
        </div>
      </div>
    </nav>
  );
}