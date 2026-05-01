import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import OnboardingModal from './components/OnboardingModal';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import LearningPaths from './components/LearningPaths';
import ChatAssistant from './components/ChatAssistant';
import FactCheck from './components/FactCheck';
import Simulation from './components/Simulation';
import VotingTracker from './components/VotingTracker';
import Quiz from './components/Quiz';
import Footer from './components/Footer';
import './App.css';

function AppContent() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <OnboardingModal />
      <Header />
      <main>
        <Hero />
        <Timeline />
        <LearningPaths />
        <ChatAssistant />
        <FactCheck />
        <Simulation />
        <VotingTracker />
        <Quiz />
      </main>
      <Footer />

      {/* Floating Chat Button */}
      <button
        className="floating-chat-btn"
        onClick={() => setChatOpen(!chatOpen)}
        title="Chat with Matdata AI"
      >
        {chatOpen ? '✕' : '💬'}
      </button>

      {/* Floating Chat Panel */}
      <ChatAssistant isFloating={true} isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
