import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-black pb-20 pt-36 text-white">
      <div className="container-site">
        <p className="eyebrow text-brand">Page not found</p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
          That page is not <em className="accent">here</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-200">
          The page may have moved. Head back to the home page or get in touch.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/">Go Home</Button>
          <Button href="/contact" variant="outlineLight">
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
}
