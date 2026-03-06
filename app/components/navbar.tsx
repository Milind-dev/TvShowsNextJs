import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="bg-indigo-400 h-16 flex justify-between items-center px-6">
      <Link href="/">Home</Link>

      <div className="flex gap-6">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/scheduled">TV Shows</Link>
        <Link href="/scheduled?country=US">US Shows</Link>
      </div>
    </nav>
  );
};
