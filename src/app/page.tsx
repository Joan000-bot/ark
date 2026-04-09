'use client';
import { useState } from 'react';
import ChatWindow from '@/components/ChatWindow';
import ChatInput from '@/components/ChatInput';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = (text: string) => {
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
  };

  return (
    <main className="flex flex-col h-screen bg-[#0a0a0a] text-white">
      <div className="p-4 border-b border-white/10 text-center text-sm tracking-widest opacity-40">ARK</div>
      <ChatWindow messages={messages} />
      <ChatInput onSend={sendMessage} />
    </main>
  );
}