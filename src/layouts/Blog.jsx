import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import data from "../data/posts.json";

function ContentBlock({ block }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="mt-8 mb-3 text-xl font-bold text-gray-900">
          {block.text}
        </h2>
      );
    case "paragraph":
      return <p className="mb-5 leading-relaxed text-gray-600">{block.text}</p>;
    case "quote":
      return (
        <blockquote className="my-6 rounded-lg bg-gray-50 p-6 italic text-gray-700">
          “ {block.text} ”
        </blockquote>
      );
    case "image":
      return (
        <img
          src={block.src}
          alt={block.alt}
          className="my-6 h-105 w-full rounded-lg object-cover"
        />
      );
    case "ad":
      return (
        <div className="my-6 mx-auto flex h-25 w-187.5 max-w-full flex-col items-center justify-center rounded-xl bg-[#E8E8EA] text-center">
          <span className="text-[14px] font-normal text-[#696A75]">
            {block.label}
          </span>
          <span className="font-semibold text-[#696A75] text-[20px]">
            {block.text}
          </span>
          <span className="text-[18px] font-normal text-[#696A75]">
            {block.size}
          </span>
        </div>
      );
    default:
      return null;
  }
}

export default function Blog() {
  const { id } = useParams();
  const post = data.posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="text-gray-500">Post not found.</p>
          <Link
            to="/"
            className="mt-4 inline-block text-indigo-600 hover:underline"
          >
            Back to all posts
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto max-w-3xl px-6 py-10">
        <span className="inline-block w-fit rounded-md bg-badge-bg px-2.5 py-1 text-xs font-medium text-badge-text">
          {post.category}
        </span>

        <h1 className="mt-4 text-3xl font-bold leading-tight text-gray-900">
          {post.title}
        </h1>

        <div className="mt-4 flex items-center gap-2">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="text-sm font-medium text-gray-800">
            {post.author.name}
          </span>
          <span className="text-sm text-gray-400">{post.date}</span>
        </div>

        <img
          src={post.coverImage}
          alt={post.title}
          className="my-6 h-105 w-full rounded-lg object-cover"
        />

        <article>
          {data.bodyTemplate.map((block, i) => (
            <ContentBlock key={i} block={block} />
          ))}
        </article>
      </main>
    </div>
  );
}
