import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';

export default function Requests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  const fetchRequests = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('requests')
      .select('*, profiles!requests_from_user_fkey(name)')
      .eq('to_user', user.id)
      .order('created_at', { ascending: false });
    setRequests(data || []);
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const channel = supabase.channel('requests')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'requests',
        filter: `to_user=eq.${user.id}` }, fetchRequests)
      .subscribe();
    fetchRequests();
    return () => supabase.removeChannel(channel);
  }, [user, fetchRequests]);

  const handleAction = async (req, status) => {
    await supabase.from('requests').update({ status }).eq('id', req.id);
    if (status === 'accepted') {
      await supabase.from('chats').insert({ users: [req.from_user, req.to_user] });
    }
    fetchRequests();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mt-4 text-white">Incoming Requests</h2>
      {requests.length === 0 && <p className="text-gray-400 mt-2">No requests yet.</p>}
      {requests.map(req => (
        <div key={req.id}
          className="bg-gray-800 text-white p-3 rounded-lg mt-2 flex justify-between items-center">
          <div>
            <p>Request from: <span className="font-semibold">{req.profiles?.name || 'Unknown'}</span></p>
            <p>Status: {req.status}</p>
          </div>
          {req.status === 'pending' && (
            <div className="flex gap-2">
              <button onClick={() => handleAction(req, 'accepted')}
                className="px-3 py-1 bg-green-500 rounded">Accept</button>
              <button onClick={() => handleAction(req, 'rejected')}
                className="px-3 py-1 bg-red-500 rounded">Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}