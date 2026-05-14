import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import ListingCard from '../components/ListingCard';

export default function Home() {
  const [listings, setListings] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    supabase.from('housing')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => setListings(data || []));
  }, []);

  const filteredListings = listings.filter(l => {
    if (filter === 'all') return true;
    if (filter === 'flats') return l.type?.toLowerCase() === 'flat';
    if (filter === 'pg-gents') return l.type?.toLowerCase() === 'pg' && l.pg_type?.toLowerCase() === 'gents';
    if (filter === 'pg-ladies') return l.type?.toLowerCase() === 'pg' && l.pg_type?.toLowerCase() === 'ladies';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white p-6">
      <h2 className="text-2xl font-bold mb-6">PGs & Flats near SRM</h2>
      <div className="flex gap-4 mb-6">
        {[
          { key: 'all', label: 'All' },
          { key: 'flats', label: 'Flats' },
          { key: 'pg-gents', label: 'PG - Gents' },
          { key: 'pg-ladies', label: 'PG - Ladies' },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded ${filter === f.key ? 'bg-blue-500' : 'bg-gray-700'}`}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredListings.length > 0
          ? filteredListings.map(l => <ListingCard key={l.id} {...l} imageUrl={l.image_url} mapLink={l.map_link} createdBy={l.created_by} />)
          : <p className="text-gray-400">No listings available</p>}
      </div>
    </div>
  );
}