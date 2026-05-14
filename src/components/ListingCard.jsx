import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';
import { MoreVertical } from 'lucide-react';

export default function ListingCard({
  id, title: initialTitle, location: initialLocation,
  rent: initialRent, mapLink: initialMapLink, map_link,
  amenities: initialAmenities, whatsapp: initialWhatsapp,
  imageUrl: initialImageUrl, image_url,
  createdBy: initialCreatedBy, created_by,
  onDelete
}) {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const resolvedMapLink = initialMapLink || map_link || '';
  const resolvedImageUrl = initialImageUrl || image_url || '';
  const resolvedCreatedBy = initialCreatedBy || created_by || '';

  const [title, setTitle] = useState(initialTitle || '');
  const [location, setLocation] = useState(initialLocation || '');
  const [rent, setRent] = useState(initialRent || '');
  const [mapLink, setMapLink] = useState(resolvedMapLink);
  const [amenities, setAmenities] = useState(
    Array.isArray(initialAmenities) ? initialAmenities.join(', ') : ''
  );
  const [whatsapp, setWhatsapp] = useState(
    initialWhatsapp ? initialWhatsapp.replace('+91', '') : ''
  );
  const [imageUrl, setImageUrl] = useState(resolvedImageUrl);

  const handleDelete = async () => {
    if (!window.confirm('Delete this listing?')) return;
    await supabase.from('housing').delete().eq('id', id);
    if (onDelete) onDelete(id);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await supabase.from('housing').update({
      title,
      location,
      rent: parseInt(rent) || 0,
      map_link: mapLink,
      amenities: amenities ? amenities.split(',').map(a => a.trim()) : [],
      whatsapp: whatsapp ? `+91${whatsapp}` : '',
      image_url: imageUrl,
    }).eq('id', id);
    alert('Listing updated!');
    setIsEditing(false);
  };

  return (
    <div className="relative bg-gray-800 text-white p-4 rounded-lg shadow-md">
      {(!resolvedCreatedBy || user?.id === resolvedCreatedBy) && (
        <div className="absolute top-2 right-2">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <MoreVertical className="w-5 h-5 text-blue-400" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 bg-black/90 text-white rounded shadow-lg z-10">
              <button onClick={() => { setIsEditing(true); setMenuOpen(false); }}
                className="block px-4 py-2 hover:bg-white/10 w-full text-left">
                Edit
              </button>
              <button onClick={handleDelete}
                className="block px-4 py-2 text-red-400 hover:bg-white/10 w-full text-left">
                Delete
              </button>
            </div>
          )}
        </div>
      )}

      {isEditing ? (
        <form onSubmit={handleUpdate} className="space-y-2 mt-2">
          <input className="w-full p-2 rounded bg-gray-700" value={title}
            onChange={e => setTitle(e.target.value)} placeholder="Title" />
          <input className="w-full p-2 rounded bg-gray-700" value={location}
            onChange={e => setLocation(e.target.value)} placeholder="Location" />
          <input className="w-full p-2 rounded bg-gray-700" type="number" value={rent}
            onChange={e => setRent(e.target.value)} placeholder="Rent" />
          <div className="flex items-center">
            <span className="px-3 py-2 bg-gray-600 rounded-l text-gray-200">+91</span>
            <input className="flex-1 p-2 rounded-r bg-gray-700" value={whatsapp}
              onChange={e => setWhatsapp(e.target.value.replace(/\D/g, ''))}
              placeholder="WhatsApp Number" />
          </div>
          <input className="w-full p-2 rounded bg-gray-700" value={amenities}
            onChange={e => setAmenities(e.target.value)} placeholder="Amenities" />
          <input className="w-full p-2 rounded bg-gray-700" value={mapLink}
            onChange={e => setMapLink(e.target.value)} placeholder="Google Maps Link" />
          <input className="w-full p-2 rounded bg-gray-700" value={imageUrl}
            onChange={e => setImageUrl(e.target.value)} placeholder="Image URL" />
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-500 px-3 py-1 rounded">Save</button>
            <button type="button" className="bg-gray-500 px-3 py-1 rounded"
              onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          {resolvedImageUrl && (
            <img src={resolvedImageUrl} alt={title}
              className="rounded-lg mb-2 w-full h-40 object-cover" />
          )}
          <h3 className="text-lg font-bold">{title}</h3>
          <p>📍 {location}</p>
          <p>💰 Rent: ₹{rent}</p>
          <p>🛠️ Amenities: {amenities || 'Not specified'}</p>
          {resolvedMapLink
            ? <a href={resolvedMapLink} target="_blank" rel="noopener noreferrer"
                className="text-red-400">📍 View on Maps</a>
            : <p className="text-gray-400">No map link</p>}
          {whatsapp
            ? <a href={`https://wa.me/91${whatsapp}`} target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 font-semibold block">
                💬 Chat on WhatsApp
              </a>
            : <p className="text-gray-400">No WhatsApp available</p>}
        </>
      )}
    </div>
  );
}