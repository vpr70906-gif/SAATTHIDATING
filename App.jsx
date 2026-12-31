import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DiscoverScreen from './screens/DiscoverScreen';
import MatchesScreen from './screens/MatchesScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import MatchModal from './components/MatchModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [newMatch, setNewMatch] = useState(null);

  const handleOpenChat = (match) => {
    setSelectedMatch(match);
    setActiveTab('chat');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-brand-600">
            SAATTHIDATING
          </h1>
          <span className="text-xs font-medium text-gray-500">Find your match</span>
        </div>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto px-4 py-4 pb-20">
        {activeTab === 'discover' && (
          <DiscoverScreen onMatch={(profile) => setNewMatch(profile)} />
        )}
        {activeTab === 'matches' && (
          <MatchesScreen onSelectMatch={handleOpenChat} />
        )}
        {activeTab === 'chat' && (
          <ChatScreen
            match={selectedMatch}
            onBack={() => setActiveTab('matches')}
          />
        )}
        {activeTab === 'profile' && <ProfileScreen />}
      </main>

      <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />

      {newMatch && (
        <MatchModal
          profile={newMatch}
          onClose={() => setNewMatch(null)}
          onMessage={() => {
            const match = newMatch;
            setNewMatch(null);
            handleOpenChat(match);
          }}
        />
      )}
    </div>
  );
}
