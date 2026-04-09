'use client';
import { useState } from 'react';

export default function ChatInput({ onSend }: { onSend: (text: string) => void }) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue('');
  };

  return (
    <div className="p-4 border-t border-white/10 flex gap-2">
      <input
        className="flex-1 bg-white/10 rounded-full px-4 py-2 text-sm outline-none placeholder:opacity-30"
        placeholder="说点什么..."
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSend()}
      />
      <button
        onClick={handleSend}
        className="bg-white text-black rounded-full px-4 py-2 text-sm"
      >
        发送
      </button>
    </div>
  );
}