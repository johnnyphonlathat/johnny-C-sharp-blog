export default function BlogCard({
  image,
  category,
  title,
  description,
  author,
  date,
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#5541a8]/60 bg-[#201c3d] transition-transform hover:-translate-y-1">
      <img className="aspect-[16/9] w-full object-cover" src={image} alt={title} />

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 w-fit rounded-full bg-[#6d28d9]/30 px-3 py-1 text-xs font-medium text-[#c4b5fd]">
          {category}
        </span>
        <h3 className="mb-2 text-lg font-semibold leading-snug text-white">
          {title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-6 text-[#aaa]">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#5541a8]/50 pt-4 text-xs text-[#c4bfd3]">
          <span>{author}</span>
          <time>{date}</time>
        </div>
      </div>
    </article>
  );
}
