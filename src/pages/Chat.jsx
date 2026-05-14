import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';

export default function Chat() {
  const { chatId } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    // Load existing messages
    supabase.from('messages').select('*')
      .eq('chat_id', chatId)
      .order('created_at')
      .then(({ data }) => setMessages(data || []));

    // Real-time listener — same as Firestore onSnapshot
    const channel = supabase.channel(`chat-${chatId}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public',
        table: 'messages', filter: `chat_id=eq.${chatId}`
      }, payload => {
        setMessages(prev => [...prev, payload.new]);
      }).subscribe();

    return () => supabase.removeChannel(channel);
  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await supabase.from('messages').insert({
      chat_id: chatId,
      sender_id: user.id,
      text,
    });
    setText('');
  };

  return (
    <div className="p-4 h-screen flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-2">
        {messages.map(m => (
          <div key={m.id}
            className={`p-2 rounded max-w-xs ${m.sender_id === user.id ? 'bg-blue-500 ml-auto text-white' : 'bg-gray-600 text-white'}`}>
            {m.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={sendMessage} className="flex gap-2 mt-2">
        <input className="flex-1 p-2 rounded bg-gray-700 text-white"
          value={text} onChange={e => setText(e.target.value)}
          placeholder="Type a message..." />
        <button type="submit" className="bg-green-500 px-4 py-2 rounded text-white">Send</button>
      </form>
    </div>
  );
}