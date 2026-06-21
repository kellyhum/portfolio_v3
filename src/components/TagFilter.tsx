import { useState } from "react";

interface Post {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
}

interface Props {
  posts: Post[];
  allTags: string[];
}

export default function TagFilter({ posts, allTags }: Props) {
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? posts : posts.filter((p) => p.tags.includes(active));

  return (
    <div className="flex flex-col gap-8">
      {/* tag buttons */}
      <div className="flex flex-wrap gap-2">
        {["all", ...allTags].map((tag) => (
          <button
            key={tag}
            onClick={() => setActive(tag)}
            className={`hover:cursor-pointer font-mono text-xs rounded-full px-2 py-0.5 border transition-opacity duration-200 ${
              active === tag
                ? "text-accent border-accent/40 opacity-100"
                : "text-muted border-border opacity-60 hover:opacity-100"
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* posts */}
      <div className="flex flex-col gap-4">
        {filtered.map((post) => (
          <a
            key={post.id}
            href={`/blog/${post.id}`}
            className="relative p-4 rounded-md border border-[#b5921a] overflow-hidden group transition-colors duration-200"
            style={{ background: "linear-gradient(135deg, #1f1a0e, #252010, #1c1a0c)" }}
            >
            {/* streak */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-yellow-200/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-900 ease-in-out -skew-x-12" />
            
            <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-base text-foreground">{post.title}</p>
                <p className="font-mono text-xs text-muted shrink-0">{post.date}</p>
            </div>
            <p className="text-sm text-muted leading-relaxed mt-1">{post.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
                {post.tags.map((tag) => (
                <span key={tag} className="font-mono text-xs text-accent border border-accent/40 rounded-full px-2 py-0.5">
                    #{tag}
                </span>
                ))}
            </div>
            </a>
        ))}
      </div>
    </div>
  );
}