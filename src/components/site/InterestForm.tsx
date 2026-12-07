import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

type Props = { subjects?: string[] };

export function InterestForm({ subjects }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "pending">("idle");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (name.length < 2) next["name"] = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next["email"] = "Informe um e-mail válido.";
    if (subjects && !f.get("subject")) next["subject"] = "Selecione um assunto.";
    if (message.length < 10) next["message"] = "Escreva uma mensagem com pelo menos 10 caracteres.";
    setErrors(next);
    if (Object.keys(next).length === 0) setStatus("pending");
  };

  const field =
    "mt-2 w-full rounded-[14px] border border-white/[0.12] bg-[#080d12] px-4 py-3 text-[15px] text-[#f2f5f7] placeholder:text-[#94a0ad]/60 outline-hidden transition-colors focus:border-[#2bb3d6]";
  const Err = ({ k }: { k: string }) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-xs text-red-400">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="surface-card p-8 md:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-[13px] font-medium text-[#f2f5f7]/80">Nome</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Seu nome completo"
            className={field}
            aria-invalid={!!errors["name"]}
            aria-describedby="name-err"
          />
          <Err k="name" />
        </label>

        <label className="block">
          <span className="text-[13px] font-medium text-[#f2f5f7]/80">E-mail</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="voce@empresa.com.br"
            className={field}
            aria-invalid={!!errors["email"]}
            aria-describedby="email-err"
          />
          <Err k="email" />
        </label>

        {subjects && (
          <label className="block md:col-span-2">
            <span className="text-[13px] font-medium text-[#f2f5f7]/80">Assunto</span>
            <select
              name="subject"
              defaultValue=""
              className={cn(field, "appearance-none")}
              aria-invalid={!!errors["subject"]}
              aria-describedby="subject-err"
            >
              <option value="" disabled className="bg-[#080d12] text-[#f2f5f7]">
                Selecione o tema da conversa
              </option>
              {subjects.map((s) => (
                <option key={s} value={s} className="bg-[#080d12] text-[#f2f5f7]">
                  {s}
                </option>
              ))}
            </select>
            <Err k="subject" />
          </label>
        )}

        <label className="block md:col-span-2">
          <span className="text-[13px] font-medium text-[#f2f5f7]/80">Mensagem</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Conte brevemente sobre o seu projeto, ideia ou interesse..."
            className={cn(field, "resize-none")}
            aria-invalid={!!errors["message"]}
            aria-describedby="message-err"
          />
          <Err k="message" />
        </label>

        <div className="flex flex-wrap items-center gap-5 pt-2 md:col-span-2">
          <button type="submit" className="btn-primary px-7">
            Enviar mensagem
          </button>
          <p role="status" className="text-sm text-[#94a0ad]">
            {status === "pending" &&
              "Dados validados — o canal de envio deste formulário será conectado na publicação."}
          </p>
        </div>
      </div>
    </form>
  );
}
