import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import RoommateCard from '../components/RoommateCard';

export default function Roommates() {
  const [roommates, setRoommates] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    supabase.from('roommates')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => setRoommates(data || []));
  }, []);

  const filtered = filter === 'All'
    ? roommates
    : roommates.filter(r => r.gender?.toLowerCase() === filter.toLowerCase());

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-white">Find Roommates</h1>
      <div className="flex gap-2 mb-6">
        {['All', 'Male', 'Female'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300'}`}>
            {f}
          </button>
        ))}
      </div>
      {filtered.length === 0
        ? <p className="text-red-400">No roommates found</p>
        : <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(r => (
              <RoommateCard key={r.id} roommate={{...r, createdBy: r.created_by, flatName: r.flat_name, totalMembers: r.total_members, currentMembers: r.current_members, totalRent: r.total_rent}} id={r.id} />
            ))}
          </div>}
    </div>
  );
}