import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import AutismQuiz from "./pages/AutismQuiz.tsx";
import Episodes from "./pages/Episodes.tsx";
import EpisodePage from "./pages/EpisodePage.tsx";
import EpisodeList from "./pages/EpisodeList.tsx";
import About from "./pages/About.tsx";
import Contact from "./pages/Contact.tsx";
import Waitlist from "./pages/Waitlist.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/autism-quiz" element={<AutismQuiz />} />
          <Route path="/episodes" element={<Episodes />} />
          <Route path="/blog" element={<EpisodeList mode="read" />} />
          <Route path="/watch" element={<EpisodeList mode="watch" />} />
          <Route path="/listen" element={<Episodes />} />
          <Route path="/blog/:slug" element={<EpisodePage mode="read" />} />
          <Route path="/listen/:slug" element={<EpisodePage mode="listen" />} />
          <Route path="/watch/:slug" element={<EpisodePage mode="watch" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/waitlist" element={<Waitlist />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
