import { PageHeading } from "@ssb-diaries/ui";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-content-center gap-3 px-6 text-center">
      <PageHeading className="font-serif text-5xl">SSB Diaries</PageHeading>
      <p>Every Journey Has a Story.</p>
    </main>
  );
}
