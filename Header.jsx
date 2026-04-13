export default function Header() {
  const navItems = ['Home', 'About', 'Contact']

  return (
    <header className="bg-slate-800 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <div className="text-xl font-bold text-blue-400">Rathna dev</div>
        
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <a key={item} href="#" className="text-white hover:text-green-400 font-medium transition-colors">
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}