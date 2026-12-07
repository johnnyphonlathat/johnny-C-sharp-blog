import { ChevronDown, Search } from "lucide-react";
import BlogCard from "./BlogCard";
import blogPosts from "../data/blogPosts";

const categories = ["Highlight", "Cat", "Inspiration", "General"];

function SearchField() {
  return (
    <label className="relative block w-full md:max-w-[280px]">
      <span className="sr-only">Search articles</span>
      <input
        className="h-11 w-full rounded-lg border border-[#5541a8] bg-[#151532] py-2 pl-4 pr-10 text-sm text-white outline-none placeholder:text-[#aaa] focus:border-[#a78bfa] focus:ring-2 focus:ring-[#a78bfa]/30"
        type="search"
        placeholder="Search"
      />
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#aaa]"
      />
    </label>
  );
}

export default function ArticleSection() {
  return (
    <section
      aria-labelledby="latest-articles-heading"
      className="mt-12 rounded-[20px] border border-[#5541a8] bg-[#151532] p-6 sm:p-10"
    >
      <h2
        id="latest-articles-heading"
        className="mb-5 text-2xl font-bold text-white"
      >
        Latest articles
      </h2>

      <div className="flex flex-col gap-4 rounded-2xl bg-[#201c3d] p-4 md:flex-row md:items-center md:justify-between">
        <div className="hidden items-center gap-2 md:flex" aria-label="Categories">
          {categories.map((category, index) => (
            <span
              key={category}
              className={`rounded-lg px-4 py-2 text-sm ${
                index === 0
                  ? "bg-[#6d28d9] font-medium text-white"
                  : "text-[#c4bfd3]"
              }`}
            >
              {category}
            </span>
          ))}
        </div>

        <div className="hidden w-full md:flex md:justify-end">
          <SearchField />
        </div>

        <div className="flex flex-col gap-4 md:hidden">
          <SearchField />
          <label className="flex flex-col gap-2 text-sm text-[#c4bfd3]">
            <span>Category</span>
            <span className="relative">
              <select
                className="h-11 w-full appearance-none rounded-lg border border-[#5541a8] bg-[#151532] px-4 pr-10 text-white outline-none focus:border-[#a78bfa] focus:ring-2 focus:ring-[#a78bfa]/30"
                defaultValue="Highlight"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#aaa]"
              />
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {blogPosts.map((post) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </section>
  );
}
