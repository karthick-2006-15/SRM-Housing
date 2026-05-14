import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';

export default function AddHousing() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [mapLink, setMapLink] = useState('');
  const [rent, setRent] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [amenities, setAmenities] = useState('');
  const [file, setFile] = useState(null);
  const [type, setType] = useState('Flat');
  const [pgType, setPgType] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { setMessage('You must be logged in.'); return; }

    let imageUrl = '';
    if (file) {
      const fileName = `${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from('housing-images')
        .upload(fileName, file);
      if (!uploadError) {
        const { data } = supabase.storage
          .from('housing-images')
          .getPublicUrl(fileName);
        imageUrl = data.publicUrl;
      }
    }

    const { error } = await supabase.from('housing').insert({
      title: title || 'Untitled',
      location: location || 'Not specified',
      map_link: mapLink || '',
      rent: rent ? parseInt(rent) : null,
      whatsapp: whatsapp ? `+91${whatsapp}` : '',
      amenities: amenities ? amenities.split(',').map(a => a.trim()) : [],
      type,
      pg_type: type === 'PG' ? pgType : '',
      image_url: imageUrl,
      created_by: user.id,
    });

    if (error) setMessage('Failed to add housing.');
    else {
      setMessage('Housing added successfully!');
      setTitle(''); setLocation(''); setMapLink(''); setRent('');
      setWhatsapp(''); setAmenities(''); setFile(null);
      setType('Flat'); setPgType('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
      <div className="mt-10 bg-white/10 p-8 rounded-2xl shadow-lg backdrop-blur-lg w-[450px]">
        <h1 className="text-2xl font-bold text-center text-blue-400 mb-6">Add Housing</h1>
        {message && <p className="text-center mb-4">{message}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Title" value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg bg-white/20" />
          <input type="text" placeholder="Location" value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg bg-white/20" />
          <input type="text" placeholder="Google Maps Link" value={mapLink}
            onChange={e => setMapLink(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg bg-white/20" />
          <input type="number" placeholder="Rent (₹)" value={rent}
            onChange={e => setRent(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg bg-white/20" />
          <select value={type} onChange={e => setType(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg bg-white/20">
            <option value="Flat">Flat</option>
            <option value="PG">PG</option>
          </select>
          {type === 'PG' && (
            <select value={pgType} onChange={e => setPgType(e.target.value)}
              className="w-full p-3 mb-3 rounded-lg bg-white/20">
              <option value="">Select PG Type</option>
              <option value="Gents">Gents</option>
              <option value="Ladies">Ladies</option>
            </select>
          )}
          <div className="flex items-center w-full mb-3">
            <span className="px-3 py-3 bg-white/30 rounded-l-lg text-gray-900 font-semibold">+91</span>
            <input type="text" placeholder="WhatsApp Number (optional)" value={whatsapp}
              onChange={e => setWhatsapp(e.target.value.replace(/\D/g, ''))}
              className="flex-1 p-3 rounded-r-lg bg-white/20" />
          </div>
          <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])}
            className="w-full p-3 mb-3 rounded-lg bg-white/20 text-white" />
          <input type="text" placeholder="Amenities (e.g. WiFi, Food, AC)" value={amenities}
            onChange={e => setAmenities(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg bg-white/20" />
          <button type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 rounded-lg font-semibold hover:opacity-90">
            Add Housing
          </button>
        </form>
      </div>
    </div>
  );
}