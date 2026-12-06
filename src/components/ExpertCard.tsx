import type { Expert } from "../data/content";
import SmartLink from "./SmartLink";

export default function ExpertCard({ slug, name, role, founder, image }: Expert) {
  return (
    <article className="expert">
      <SmartLink href={`/experts/${slug}`} className="expert__img"><img src={image} alt={name} loading="lazy" /></SmartLink>
      <h3>{name}</h3>
      <p>{role}{founder && " | Founder"}</p>
      <SmartLink className="link" href={`/experts/${slug}`}>Read more</SmartLink>
    </article>
  );
}
