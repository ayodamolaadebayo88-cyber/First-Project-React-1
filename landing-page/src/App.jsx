import logo from './assets/Image/Company logo.png'

function App() {
  const features = [
    { title: 'Fast', desc: 'Built with Vite for instant startup and quick updates.' },
    { title: 'Simple', desc: 'Clean components that are easy to read and change.' },
    { title: 'Responsive', desc: 'Looks good on phones, tablets, and desktops.' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-4 flex items-center justify-between">
        <img src={logo} alt="Company logo" className="h-10 w-auto" />
        <ul className="flex gap-6">
          <li><a href="#home" className="hover:underline">Home</a></li>
          <li><a href="#features" className="hover:underline">Features</a></li>
          <li><a href="#contact" className="hover:underline">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <header id="home" className="text-center py-24 px-6 bg-white">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Welcome to My Landing Page</h2>
        <p className="max-w-xl mx-auto text-lg text-gray-600 mb-8">
          A simple page built with React, Vite, and Tailwind CSS.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg">
          Get Started
        </button>
      </header>

      {/* Cards */}
      <section id="features" className="max-w-5xl mx-auto py-16 px-6 grid gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer id="contact" className="mt-auto bg-gray-800 text-gray-300 text-center py-6">
        © 2026 MyLogo. All rights reserved.
      </footer>
    </div>
  )
}

export default App