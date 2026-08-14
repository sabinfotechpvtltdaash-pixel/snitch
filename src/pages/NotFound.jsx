import Container from "../components/layout/Container";
import Button from "../components/shared/Button";
import ScrollReveal from "../components/shared/ScrollReveal";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-cream pt-20">
      <Container>
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-bold tracking-[0.24em] text-clay uppercase">
            Error 404
          </p>

          <h1 className="mt-5 font-display text-5xl leading-tight text-ink sm:text-6xl">
            This page could not be woven together.
          </h1>

          <p className="mx-auto mt-6 max-w-lg leading-7 text-muted">
            The page you are looking for may have moved, changed, or may not
            exist.
          </p>

          <Button href="/" className="mt-9">
            Return Home
          </Button>
        </ScrollReveal>
      </Container>
    </main>
  );
}