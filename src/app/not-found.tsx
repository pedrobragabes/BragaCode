import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs text-[#667085]">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#98a2b3]">
        O endereço acessado não existe ou foi movido.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Voltar ao início</span>
      </Link>
    </section>
  );
}
