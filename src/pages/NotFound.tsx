import Button from "../components/Button";
import PageHero from "../components/PageHero";
import Section from "../components/Section";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" />
      <Section><p>The page you are looking for does not exist.</p><Button href="/">Back to home</Button></Section>
    </>
  );
}
