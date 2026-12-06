import { useRef } from "react";
import type { Article } from "../data/content";
import ArticleCard from "./ArticleCard";

export default function ArticleCarousel({ items }: { items: Article[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="carousel">
      <div className="carousel__track" ref={track}>
        {items.map((a) => <ArticleCard key={a.title} {...a} />)}
      </div>
      <div className="carousel__ctrl">
        <button aria-label="Previous" onClick={() => scroll(-1)}>‹</button>
        <button aria-label="Next" onClick={() => scroll(1)}>›</button>
      </div>
    </div>
  );
}
