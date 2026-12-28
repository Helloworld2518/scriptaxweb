import { img } from "../data/content";
import client from "../assets/our client.svg";
export default function ClientLogos({ count = 12, seed = "logo" }: { count?: number; seed?: string }) {
  return (
    <div className="logos">
      <img src={client} alt="Our experts" width={1000} />
    </div>
  );
}
