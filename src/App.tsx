import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { RoadmapProvider } from "@/contexts/RoadmapContext";
import { ChatProvider } from "@/contexts/ChatContext";
import { ProgressProvider } from "@/contexts/ProgressContext";
import { GenerationProvider } from "@/contexts/GenerationContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Roadmaps from "./pages/Roadmaps";
import RoadmapDetail from "./pages/RoadmapDetail";
import Chat from "./pages/Chat";
import Config from "./pages/Config";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ThemeProvider>
        <AuthProvider>
          <RoadmapProvider>
            <ChatProvider>
              <ProgressProvider>
                <GenerationProvider>
                  <Toaster />
                  <Sonner />
                  <BrowserRouter>
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/roadmaps" element={<Roadmaps />} />
                      <Route path="/roadmap/:id" element={<RoadmapDetail />} />
                      <Route path="/chat" element={<Chat />} />
                      <Route path="/config" element={<Config />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </BrowserRouter>
                </GenerationProvider>
              </ProgressProvider>
            </ChatProvider>
          </RoadmapProvider>
        </AuthProvider>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;