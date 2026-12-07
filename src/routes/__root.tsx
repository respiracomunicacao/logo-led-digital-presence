import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { SmoothScroll } from "../components/site/SmoothScroll";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030608] px-4 text-[#f2f5f7]">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-normal tracking-[-0.04em]">404</h1>
        <h2 className="mt-4 text-xl font-medium">Página não encontrada</h2>
        <p className="mt-2 text-sm text-[#94a0ad]">
          O endereço que você procurou não existe ou foi movido.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-primary px-6 py-3 text-sm">
            Voltar para a Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030608] px-4 text-[#f2f5f7]">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-medium tracking-tight">Algo deu errado</h1>
        <p className="mt-2 text-sm text-[#94a0ad]">
          Não foi possível carregar esta página. Tente novamente ou volte para a Home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary px-5 py-2.5 text-sm"
          >
            Tentar novamente
          </button>
          <a href="/" className="btn-ghost px-5 py-2.5 text-sm">
            Ir para a Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Grupo G3MB — O potencial de cada um. A força de todos." },
      {
        name: "description",
        content:
          "Conectamos empresas, pessoas e conhecimentos para desenvolver soluções, impulsionar negócios e criar novas oportunidades.",
      },
      { property: "og:site_name", content: "Grupo G3MB" },
      { property: "og:title", content: "Grupo G3MB — O potencial de cada um. A força de todos." },
      {
        property: "og:description",
        content:
          "Conectamos empresas, pessoas e conhecimentos para desenvolver soluções, impulsionar negócios e criar novas oportunidades.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#f2f5f7] focus:px-4 focus:py-2 focus:text-[#030608]"
      >
        Pular para o conteúdo
      </a>
      <SmoothScroll />
      <Header />
      <main id="conteudo" className="relative">
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
