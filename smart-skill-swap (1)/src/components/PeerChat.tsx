import React, { useState } from 'react';
import { User, ChatMessage } from '../types';
import { Send, Image, MessageSquareCode, Paperclip, Code, Smile } from 'lucide-react';

interface PeerChatProps {
  currentUser: User;
  allUsers: User[];
  messages: ChatMessage[];
  onSendMessage: (receiverId: number, text: string) => void;
  selectedPeerId: number | null;
  onSelectPeer: (peerId: number) => void;
}

export default function PeerChat({
  currentUser,
  allUsers,
  messages,
  onSendMessage,
  selectedPeerId,
  onSelectPeer
}: PeerChatProps) {
  const [inputText, setInputText] = useState('');

  // Find all active interactive peers (exclude admins)
  const peersList = allUsers.filter(u => u.id !== currentUser.id && u.role !== 'Admin');
  
  // Set default selectedPeer if none is active
  const activePeerId = selectedPeerId || (peersList.length > 0 ? peersList[0].id : null);
  const activePeer = allUsers.find(u => u.id === activePeerId);

  // Filter messages exchanged with selected peer
  const conversationMessages = messages.filter(
    m => (m.senderId === currentUser.id && m.receiverId === activePeerId) ||
         (m.senderId === activePeerId && m.receiverId === currentUser.id)
  ).sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activePeerId) return;

    onSendMessage(activePeerId, inputText.trim());
    setInputText('');
  };

  const shareCodeTemplate = () => {
    onSendMessage(
      activePeerId!,
      `Shared Database Script:\n\n-- Database Verification check\nSELECT u.name, s.name FROM user_skills us JOIN skills s ON us.skill_id=s.id JOIN users u ON us.user_id=u.id;`
    );
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3 h-[500px] transition-colors">
      
      {/* 1. Chats Directory left pane */}
      <div className="border-r border-slate-200 dark:border-slate-700/80 md:col-span-1 flex flex-col h-full bg-slate-50 dark:bg-slate-900/40">
        <div className="p-4 border-b border-slate-200 dark:border-slate-750">
          <h3 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-xs flex items-center gap-1.5 matches-title">
            Active Study Circles
          </h3>
          <p className="text-[10px] text-slate-400 mt-0.5">Toggle peer exchange channels</p>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1.5 scrollbar-thin">
          {peersList.map(peer => {
            const isSelected = peer.id === activePeerId;
            const lastMsg = messages
              .filter(m => (m.senderId === currentUser.id && m.receiverId === peer.id) ||
                            (m.senderId === peer.id && m.receiverId === currentUser.id))
              .pop();

            return (
              <button
                key={peer.id}
                onClick={() => onSelectPeer(peer.id)}
                className={`w-full text-left p-3 rounded-xl transition-all border flex items-center gap-3 ${
                  isSelected
                    ? 'bg-white dark:bg-slate-800 border-indigo-150 dark:border-indigo-900 text-slate-800 dark:text-white shadow-xs'
                    : 'bg-transparent border-transparent text-slate-650 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <img
                  src={peer.avatar}
                  alt={peer.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-xs truncate max-w-[100px]">{peer.name}</span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase">
                      {peer.streak > 10 ? 'Elite' : 'Member'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">
                    {lastMsg ? lastMsg.messageText : `Click to begin skill swap...`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive message field right frame */}
      <div className="md:col-span-2 flex flex-col h-full">
        {activePeer ? (
          <>
            {/* Header info */}
            <div className="p-4 border-b border-rose-50 dark:border-slate-700/50 flex justify-between items-center bg-white dark:bg-slate-800/40">
              <div className="flex items-center gap-3">
                <img
                  src={activePeer.avatar}
                  alt={activePeer.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div>
                  <h4 className="font-bold text-xs text-slate-800 dark:text-white leading-normal">
                    {activePeer.name}
                  </h4>
                  <p className="text-[10px] text-indigo-500 font-bold tracking-wide flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    {activePeer.availability}
                  </p>
                </div>
              </div>
              <button
                onClick={shareCodeTemplate}
                className="text-[10px] bg-slate-100 dark:bg-indigo-950/20 hover:bg-slate-200 text-slate-600 dark:text-indigo-300 font-mono transition-colors font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-indigo-900/40 flex items-center gap-1"
                title="Dispatches SQL JOIN syntax verbatim to active peer chat bubble"
              >
                <Code className="w-3.5 h-3.5" />
                Share SQL Code
              </button>
            </div>

            {/* Bubble Logs list */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50 dark:bg-slate-900/20 scrollbar-thin">
              {conversationMessages.length > 0 ? (
                conversationMessages.map(msg => {
                  const isMe = msg.senderId === currentUser.id;
                  const formattedTime = new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  });

                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fade-in`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl p-3 shadow-xs text-xs whitespace-pre-line leading-relaxed ${
                          isMe
                            ? 'bg-indigo-600 text-white rounded-tr-none'
                            : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700 rounded-tl-none'
                        }`}
                      >
                        <p>{msg.messageText}</p>
                        <span
                          className={`block text-[9px] mt-1.5 text-right font-mono ${
                            isMe ? 'text-indigo-200' : 'text-slate-400'
                          }`}
                        >
                          {formattedTime}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                  <MessageSquareCode className="w-12 h-12 text-slate-300 mb-2.5" />
                  <p className="text-xs">No active chat logs.</p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Send a message to introduce yourself or finalize a learning schedule!
                  </p>
                </div>
              )}
            </div>

            {/* Message input bar */}
            <form
              onSubmit={handleSend}
              className="p-4 border-t border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800/40 flex items-center gap-3.5"
            >
              <div className="flex items-center gap-1 hover:text-slate-700 text-slate-400">
                <button
                  type="button"
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-750 rounded-lg transition-colors"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1">
                <input
                  type="text"
                  placeholder={`Write your peer query response to ${activePeer.name}...`}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-slate-400">
            <MessageSquareCode className="w-12 h-12 text-slate-300 mb-2" />
            <p className="text-sm">Please register or link study partners to initiate chat terminals.</p>
          </div>
        )}
      </div>

    </div>
  );
}
