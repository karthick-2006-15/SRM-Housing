import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import ListingCard from '../components/ListingCard';

export default function Listings() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    supabase.from('housing')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => setListings(data || []));
  }, []);

  const handleDelete = (id) => {
    setListings(prev => prev.filter(l => l.id !== id));
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
      <h2 className="text-2xl font-bold mb-6">Available Housing Near SRM</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {listings.length > 0
          ? listings.map(l => (
              <ListingCard key={l.id} {...l}
                imageUrl={l.image_url}
                mapLink={l.map_link}
                createdBy={l.created_by}
                onDelete={handleDelete} />
            ))
          : <p className="text-gray-400">No listings available.</p>}
      </div>
    </div>
  );
}