import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          학습 자료
        </h1>
        <p className="text-muted-foreground text-pretty">
          {siteConfig.description}
        </p>
      </header>
    </div>
  );
}
