
export default function HeroSection() {
  return (
    <section className="mt-12 flex flex-col items-center gap-10 rounded-[20px] border border-[#5541a8] bg-[#151532] p-6 sm:p-10 lg:flex-row">
      <div className="flex-1">
        <h1 className="text-4xl font-bold text-white sm:text-[45px]">
          Welcome to my
          <span className="text-[#a78bfa]"> C# World!</span>
        </h1>

        <p className="my-5 leading-[1.8] text-[#aaa]">
          บันทึกการเดินทางของผมในการเรียนรู้ C#
          และ Programming ตั้งแต่พื้นฐาน
        </p>

        <button className="cursor-pointer rounded-[10px] border-0 bg-[#6d28d9] px-[25px] py-[14px] text-white transition-colors hover:bg-[#7c3aed]">
          Explore My Blog →
        </button>
      </div>

      <div className="w-full flex-1">
        <img
          className="h-[350px] w-full rounded-[15px] object-cover"
          src="https://media.licdn.com/dms/image/v2/D5612AQFOy9YRYwot4Q/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1710593012614?e=2147483647&v=beta&t=P_y6NoM8gl6VOuivuV8fmIBtHzPMIfqvY7Usa-l44j4"
          alt="Programming"
        />
      </div>
    </section>
  )
}

