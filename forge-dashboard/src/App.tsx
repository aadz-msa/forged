import { Navigation } from './Navigation';
import { TeamsList } from './TeamsList';
import { SessionTimer } from './SessionTimer';
import './index.css';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1a1410] via-[#2a2422] to-[#1a1410]">
      {/* Navigation Bar */}
      <Navigation />

      {/* Main Content Area */}
      <main className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Left Panel - Teams List */}
        <div className="w-96 flex-shrink-0">
          <TeamsList />
        </div>

        {/* Center Panel - Session Timer */}
        <div className="flex-1 min-w-0">
          <SessionTimer />
        </div>
      </main>

      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 50px,
                rgba(139, 105, 20, 0.1) 50px,
                rgba(139, 105, 20, 0.1) 51px
              ),
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 50px,
                rgba(139, 105, 20, 0.1) 50px,
                rgba(139, 105, 20, 0.1) 51px
              )
            `
          }}
        />
      </div>
    </div>
  );
}

export default App;
