import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ResumePlaceholderPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-6 text-center text-[#1c1d20]">
      <div className="max-w-[480px]">
        <p className="text-xs tracking-widest text-neutral-400 uppercase">
          Resume
        </p>
        <h1 className="mt-3 text-3xl font-normal tracking-tight sm:text-4xl">
          Updating Soon
        </h1>
        <p className="mt-3 text-sm font-light text-neutral-500">
          My updated resume PDF will be available here shortly.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-xs font-medium text-[#1c1d20] transition-colors hover:border-[#1c1d20] hover:bg-[#1c1d20] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
