
function NavBar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h1>C# Journey</h1>
        <p>Code • Learn • Grow</p>
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Blog</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>
          Welcome to my
          <span> C# World!</span>
        </h1>

        <p>
          บันทึกการเดินทางของผมในการเรียนรู้ C#
          และ Programming ตั้งแต่พื้นฐาน
        </p>

        <button>Explore My Blog →</button>
      </div>

      <div className="hero-image">
        <img
          src="https://media.licdn.com/dms/image/v2/D5612AQFOy9YRYwot4Q/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1710593012614?e=2147483647&v=beta&t=P_y6NoM8gl6VOuivuV8fmIBtHzPMIfqvY7Usa-l44j4"
          alt="Programming"
        />
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="app">
      <NavBar />
      <HeroSection />
    </div>
  )
}

export default App

