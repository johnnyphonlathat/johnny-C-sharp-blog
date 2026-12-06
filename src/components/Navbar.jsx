export default function NavBar() {
  return (
    <nav className="flex flex-col gap-5 rounded-[15px] border border-[#5541a8] bg-[#151532] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <div>
        <h1 className="text-[28px] font-bold text-[#a78bfa]">C# Journey</h1>
        <p className="text-[#aaa]">Code • Learn • Grow</p>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <a className="text-white no-underline transition-colors hover:text-[#a78bfa]" href="#">Home</a>
        <a className="text-white no-underline transition-colors hover:text-[#a78bfa]" href="#">Blog</a>
        <a className="text-white no-underline transition-colors hover:text-[#a78bfa]" href="#">About</a>
        <a className="text-white no-underline transition-colors hover:text-[#a78bfa]" href="#">Contact</a>
      </div>
    </nav>
  )
}