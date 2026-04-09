import { Message } from '@/app/page';

export default function ChatWindow({ messages }: { messages: Message[] }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.length === 0 && (
        <div className="h-full flex items-center justify-center opacity-20 text-sm">
          Send a message to start
        </div>
      )}
      {messages.map(msg => (
        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
            msg.role === 'user' ? 'bg-white text-black' : 'bg-white/10 text-white'
          }`}>
            {msg.content}
          </div>
        </div>
      ))}
    </div>
  );
}