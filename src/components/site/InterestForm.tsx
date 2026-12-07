import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

type Props = { subjects?: string[]; theme?: "light" | "dark" };

/**
 * Form with client validation. No delivery channel is configured yet,
 * so a valid submit reports that honestly instead of faking success.
 */
export function InterestForm({ subjects, theme = "dark" }: Props) {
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

  const field = cn("w-full border-b bg-transparent py-4 text-lg outline-hidden transition-colors focus:border-glow", theme === "light" ? "border-abyss/25" : "border-paper/25");
  const Err = ({ k }: { k: string }) => (errors[k] ? <p id={`${k}-err`} className="mt-2 text-sm text-destructive">{errors[k]}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 md:grid-cols-2">
      <label className="block">
        <span className="eyebrow opacity-70">Nome</span>
        <input name="name" autoComplete="name" className={field} aria-invalid={!!errors["name"]} aria-describedby="name-err" />
        <Err k="name" />
      </label>
      <label className="block">
        <span className="eyebrow opacity-70">E-mail</span>
        <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors["email"]} aria-describedby="email-err" />
        <Err k="email" />
      </label>
      {subjects && (
        <label className="block md:col-span-2">
          <span className="eyebrow opacity-70">Assunto</span>
          <select name="subject" defaultValue="" className={cn(field, "appearance-none")} aria-invalid={!!errors["subject"]} aria-describedby="subject-err">
            <option value="" disabled className="text-abyss">Selecione</option>
            {subjects.map((s) => <option key={s} className="text-abyss">{s}</option>)}
          </select>
          <Err k="subject" />
        </label>
      )}
      <label className="block md:col-span-2">
        <span className="eyebrow opacity-70">Mensagem</span>
        <textarea name="message" rows={4} className={cn(field, "resize-none")} aria-invalid={!!errors["message"]} aria-describedby="message-err" />
        <Err k="message" />
      </label>
      <div className="flex flex-wrap items-center gap-6 md:col-span-2">
        <button type="submit" className="rounded-full border border-current px-8 py-4 text-sm font-medium transition-colors hover:border-brand hover:bg-brand hover:text-primary-foreground">
          Enviar mensagem →
        </button>
        <p role="status" className="text-sm opacity-80">
          {status === "pending" && "Dados válidos — o canal de envio deste formulário ainda está pendente de configuração, então a mensagem não foi enviada."}
        </p>
      </div>
    </form>
  );
}
