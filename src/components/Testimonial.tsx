interface Props { text: string; name: string; role: string }

export default function Testimonial({ text, name, role }: Props) {
  return (
    <figure className="quote">
      <blockquote>{text}</blockquote>
      <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
    </figure>
  );
}
