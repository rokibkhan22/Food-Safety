import React from 'react';
import ReferencePanel from './components/ReferencePanel';
import AudioVisualizer from './components/AudioVisualizer';
import { useLiveApi } from './hooks/use-live-api';
import { MicrophoneIcon, SpeakerWaveIcon, StopIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  const { isConnected, isConnecting, error, connect, disconnect, volume } = useLiveApi();

  return (
    <div className="flex flex-col h-screen bg-slate-100 overflow-hidden font-sans">
      {/* Header */}
      <header className="flex-none bg-blue-900 text-white p-4 shadow-md z-10">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/10 rounded-full">
               <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
            <div>
                <h1 className="text-xl font-bold tracking-tight">BRCGS Clause 3 Assistant</h1>
                <p className="text-xs text-blue-200">Powered by Gemini 2.5 Live API</p>
            </div>
          </div>
          <div className="text-sm bg-blue-800 px-3 py-1 rounded-full border border-blue-700">
             Issue 9 Compliance
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Reference Text */}
        <div className="flex-1 hidden md:block border-r border-slate-200">
           <ReferencePanel />
        </div>

        {/* Right Panel: Voice Interaction */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 relative">
          
          <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center gap-6 border border-slate-100">
            
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Voice Assistant</h2>
                <p className="text-slate-500">
                    {isConnected 
                        ? "Listening... Ask about Food Safety Management." 
                        : "Connect to start a conversation about Clause 3."}
                </p>
            </div>

            {/* Visualizer Area */}
            <div className="w-full relative">
                 <AudioVisualizer isActive={isConnected} volume={volume} />
                 
                 {!isConnected && !isConnecting && (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm italic">
                        Visualizer inactive
                    </div>
                 )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm border border-red-100 w-full text-center">
                    {error}
                </div>
            )}

            {/* Controls */}
            <div className="flex gap-4 mt-2">
                {!isConnected ? (
                    <button
                        onClick={connect}
                        disabled={isConnecting}
                        className={`
                            flex items-center gap-3 px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-all transform hover:scale-105
                            ${isConnecting 
                                ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30'
                            }
                        `}
                    >
                        {isConnecting ? (
                            <>
                                <div className="w-5 h-5 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                                Connecting...
                            </>
                        ) : (
                            <>
                                <MicrophoneIcon className="w-6 h-6" />
                                Start Conversation
                            </>
                        )}
                    </button>
                ) : (
                    <button
                        onClick={disconnect}
                        className="flex items-center gap-3 px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-full text-lg font-semibold shadow-lg shadow-red-500/30 transition-all transform hover:scale-105"
                    >
                        <StopIcon className="w-6 h-6" />
                        End Session
                    </button>
                )}
            </div>

            {/* Status Badges */}
            <div className="flex gap-2 text-xs font-medium text-slate-400">
                <span className={`px-2 py-1 rounded border ${isConnected ? 'bg-green-50 text-green-600 border-green-200' : 'bg-slate-100 border-slate-200'}`}>
                    {isConnected ? 'Online' : 'Offline'}
                </span>
                <span className="px-2 py-1 rounded border bg-slate-100 border-slate-200 flex items-center gap-1">
                    <SpeakerWaveIcon className="w-3 h-3" />
                    Output: 24kHz
                </span>
            </div>

          </div>

          <div className="absolute bottom-6 text-slate-400 text-xs text-center max-w-xs">
            Using Google Gemini 2.5 Live API (Native Audio). 
            Requires microphone permission.
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;