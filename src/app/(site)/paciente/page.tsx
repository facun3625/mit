import Link from "next/link";
import { ArrowLeft, Hammer } from "lucide-react";

export const metadata = { title: "Info para el Paciente | Grupo MIT" };

export default function PacientePage() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-6 py-24">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-mit-teal/10 text-mit-teal">
          <Hammer size={28} strokeWidth={1.5} />
        </div>
        <h1 className="text-gray-900 text-3xl font-light mb-3">Página en renovación</h1>
        <p className="text-gray-500 font-light leading-relaxed mb-8">
          Estamos actualizando la información para pacientes. Muy pronto vas a encontrarla acá.
        </p>
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-mit-teal hover:underline">
          <ArrowLeft size={14} strokeWidth={1.5} /> Volver al inicio
        </Link>
      </div>
    </section>
  );
}
