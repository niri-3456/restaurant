export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-black/70 py-4 flex justify-between items-center px-8 z-20 backdrop-blur-sm">
      <h1 className="text-2xl font-bold">RESTAN</h1>
      <nav className="space-x-6 hidden md:block">
        <a href="#" className="hover:text-yellow-400 transition">Home</a>
        <a href="#" className="hover:text-yellow-400 transition">Menu</a>
        <a href="#" className="hover:text-yellow-400 transition">Blog</a>
        <a href="#" className="hover:text-yellow-400 transition">Contact</a>
      </nav>
      <a
        href="#book"
        className="bg-yellow-500 px-4 py-2 rounded-lg hover:bg-yellow-400 transition"
      >
        Book Now
      </a>
    </header>
  );
}
