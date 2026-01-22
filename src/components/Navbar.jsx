export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-lg">Yash Raj</span>
        <div className="space-x-6 text-sm font-medium">
          <a href="#work" className="hover:opacity-60">Work</a>
          <a href="#about" className="hover:opacity-60">About</a>
          <a href="#contact" className="hover:opacity-60">Contact</a>
        </div>
      </div>
    </nav>
  );
}
