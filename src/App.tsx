import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import modelPhoto from "./assets/imgi_1_487252.jpg";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const FanNotice = () => {
  const [open, setOpen] = useState(true);
  return (
    <dialog open={open} aria-labelledby="fan-notice-title" className="fixed inset-0 z-[100] m-0 h-full max-h-none w-full max-w-none bg-black/80 p-4 backdrop-blur-md" style={{display: open ? "grid" : "none", placeItems: "center"}} onClick={() => setOpen(false)} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <section className="relative max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-[28px] border border-pink-300/30 bg-gradient-to-b from-[#35152d] via-[#21101e] to-[#170d18] p-4 text-center text-white shadow-[0_20px_80px_rgba(236,72,153,0.22)]" onClick={(event) => event.stopPropagation()}>
        <button autoFocus aria-label="Fechar" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-black/80" onClick={() => setOpen(false)}>✕</button>
        <div className="relative overflow-hidden rounded-[20px] border border-pink-200/20">
          <img src={modelPhoto} alt="Modelo em destaque" className="h-60 w-full object-cover object-center" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-pink-100 backdrop-blur-md">♡ Modelo em destaque</span>
        </div>
        <p className="mb-2 mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-300">Casais VIP</p>
        <h2 id="fan-notice-title" className="font-serif text-3xl font-bold tracking-tight text-pink-50">Vamos conversar?</h2>
        <p className="mx-auto mt-3 max-w-[260px] text-sm leading-relaxed text-pink-100/80">Modelo disponível para conversar com fãs pelo WhatsApp e Telegram.</p>
        <a href="tg://resolve?domain=meucantinhoovip_bot" className="mt-5 block w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-3.5 font-semibold text-white shadow-lg shadow-emerald-900/30 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300">Quero conversar com ela</a>
        <button type="button" className="mt-3 px-3 py-2 text-xs text-pink-200/70 hover:text-white" onClick={() => setOpen(false)}>Continuar navegando</button>
      </section>
    </dialog>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<><Index /><FanNotice /></>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
