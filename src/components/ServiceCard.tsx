import type { Service } from "../data/content";
import SmartLink from "./SmartLink";

export default function ServiceCard({ title, text, href, image }: Service) {
  return (
    <article className="card">
      <SmartLink href={href} className="card__img"><img src={image} alt={title} loading="lazy" /></SmartLink>
      <h3><SmartLink href={href}>{title}</SmartLink></h3>
      <p>{text}</p>
    </article>
  );
}
