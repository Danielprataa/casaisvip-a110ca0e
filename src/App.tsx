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
    <dialog open={open} aria-labelledby="fan-notice-title" className="fixed inset-0 z-[100] m-0 h-full max-h-none w-full max-w-none bg-black/75 p-4 backdrop-blur-sm" style={{display: open ? "grid" : "none", placeItems: "center"}} onClick={() => setOpen(false)} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <section className="relative w-full max-w-sm rounded-2xl border border-white/15 bg-zinc-950 p-5 text-center text-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <button autoFocus aria-label="Fechar" className="absolute right-3 top-3 rounded-full p-2 text-zinc-300 hover:bg-white/10" onClick={() => setOpen(false)}>✕</button>
        <img src={modelPhoto} alt="Modelo em destaque" className="mx-auto mb-4 h-56 w-full rounded-xl object-cover" />
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-400">Casais VIP</p>
        <h2 id="fan-notice-title" className="text-2xl font-bold">Vamos conversar?</h2>
        <p className="mt-3 text-sm text-zinc-300">Modelo disponível para conversar com fãs pelo WhatsApp e Telegram.</p>
        <a href="tg://resolve?domain=meucantinhoovip_bot" className="mt-6 block w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-emerald-500">Quero conversar com ela</a>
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
