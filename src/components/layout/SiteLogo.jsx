import Link from "next/link";

// One logo for every page header. Size is set in globals.css (.site-logo img) so it only needs
// changing in one place.
export default function SiteLogo() {
  return (
    <Link href="/" aria-label="OverLand 4x4 home" className="site-logo">
      <img src="/assets/overland-logo.png" alt="OverLand 4x4" />
    </Link>
  );
}
