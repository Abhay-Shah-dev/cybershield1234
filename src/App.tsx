/**
 * App Root Component
 * 
 * Sets up routing, toast notifications, and global providers.
 * All routes are defined here for the single-page application.
 */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Index from "./pages/Index";
import HeadersAnalyzer from "./pages/HeadersAnalyzer";
import WebTools from "./pages/WebTools";
import Scanner from "./pages/Scanner";
import BruteForceAwareness from "./pages/BruteForceAwareness";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/headers" element={<HeadersAnalyzer />} />
          <Route path="/web-tools" element={<WebTools />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/brute-force" element={<BruteForceAwareness />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
