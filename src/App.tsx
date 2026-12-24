import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Formation from "./pages/Kurslar";
import KursDetay from "./pages/FormasyonHazirlikDetay";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import PsikodiyalektikCalisma from "./pages/PsikodiyalektikCalisma";
import Basvuru from "./pages/Basvuru";
import Basvurular from "./pages/Basvurular";
import Dersler from "./pages/Dersler";
import KurslarListesi from "./pages/KurslarListesi";
import Etkinlikler from "./pages/Etkinlikler";
import Kitap from "./pages/Kitap";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/hakkimizda" element={<About />} />
            <Route path="/formasyon" element={<Formation />} />
            <Route path="/psikodiyalektik-calisma" element={<PsikodiyalektikCalisma />} />
            <Route path="/kurslar/:slug" element={<KursDetay />} />
            <Route path="/ogreticiler" element={<Team />} />
            <Route path="/ogreticiler/:slug" element={<Team />} />
            <Route path="/basvuru" element={<Basvuru />} />
            <Route path="/dersler" element={<Dersler />} />
            <Route path="/kurslar-listesi" element={<KurslarListesi />} />
            <Route path="/on-basvurular-listesi" element={<Basvurular />} />
            <Route path="/etkinlikler" element={<Etkinlikler />} />
            <Route path="/kitap" element={<Kitap />} />
            <Route path="/iletisim" element={<Contact />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
