import { img } from "../data/content";

export default function ClientLogos({ count = 12, seed = "logo" }: { count?: number; seed?: string }) {
  return (
    <div className="logos">
      {Array.from({ length: count }, (_, i) => (
        <img key={i} src={`${img(`${seed}${i}`, 240, 120)}?grayscale`} alt={`Client logo ${i + 1}`} loading="lazy" />
      ))}
    </div>
  );
}
