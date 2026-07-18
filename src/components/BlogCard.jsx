import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  const { id, category, title, author, date, coverImage } = post;

  return (
    <Link
      to={`/blog/${id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white
                 shadow-sm transition-shadow hover:shadow-md p-4    "
    >
      <div className="aspect-16/10 w-full overflow-hidden rounded-md">
        <img
          src={coverImage}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 px-2 py-6">
        <span className="inline-block w-fit rounded-md bg-badge-bg px-2.5 py-1 text-xs font-medium text-badge-text bg-[#4B6BFB0D] text-[#4B6BFB]">
          {category}
        </span>

        <h3 className="text-lg font-bold leading-snug text-gray-900">
          {title}
        </h3>

        <div className="mt-auto flex items-center gap-2 pt-1">
          <img
            src={author.avatar}
            alt={author.name}
            className="h-7 w-7 rounded-full object-cover"
          />
          <span className="text-sm font-medium text-gray-800">
            {author.name}
          </span>
          <span className="text-sm text-gray-400">{date}</span>
        </div>
      </div>
    </Link>
  );
}
