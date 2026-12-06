import type { Article } from "../data/content";
import SmartLink from "./SmartLink";

export default function ArticleCard({ title, date, href, image }: Article) {
  return (
    <article className="article">
      <SmartLink href={href} className="card__img"><img src={image} alt={title} loading="lazy" /></SmartLink>
      <small>{date}</small>
      <h3><SmartLink href={href}>{title}</SmartLink></h3>
    </article>
  );
}
