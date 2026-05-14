import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { Link } from 'react-router-dom';

export default function Chats() {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);

  useEffect(() => {
    if (!user) return;
    supabase.from('chats')
      .select('*, profiles!inner(name)')
      .contains('users', [user.id])
      .order('created_at', { ascending: false })
      .then(({ data }) => setChats(data || []));
  }, [user]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-white">Chats</h2>
      {chats.length === 0
        ? <p className="text-gray-400">No chats yet.</p>
        : <ul className="space-y-4">
            {chats.map(chat => (
              <li key={chat.id} className="bg-white/10 p-4 rounded-lg">
                <Link to={`/chat/${chat.id}`} className="hover:underline text-white font-semibold">
                  Chat — {chat.id.slice(0, 8)}...
                </Link>
              </li>
            ))}
          </ul>}
    </div>
  );
}