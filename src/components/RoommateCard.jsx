import { useState, useRef, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { EllipsisVertical } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

export default function RoommateCard({ roommate, id }) {
  const { user } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  const [flatName, setFlatName] = useState(roommate.flatName || roommate.flat_name || '');
  const [location, setLocation] = useState(roommate.location || '');
  const [totalMembers, setTotalMembers] = useState(Number(roommate.totalMembers || roommate.total_members) || 1);
  const [currentMembers, setCurrentMembers] = useState(Number(roommate.currentMembers || roommate.current_members) || 0);
  const [totalRent, setTotalRent] = useState(Number(roommate.totalRent || roommate.total_rent) || 0);
  const [whatsapp, setWhatsapp] = useState(roommate.whatsapp || '');

  const createdBy = roommate.createdBy || roommate.created_by;
  const requiredMembers = Math.max(totalMembers - currentMembers, 0);
  const perPerson = totalMembers > 0 ? Math.floor(totalRent / totalMembers) : 0;

  const handleDelete = async () => {
    if (!confirm('Delete this roommate listing?')) return;
    await supabase.from('roommates').delete().eq('id', id);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await supabase.from('roommates').update({
      flat_name: flatName,
      location,
      total_members: totalMembers,
      current_members: currentMembers,
      total_rent: totalRent,
      whatsapp,
      per_person: perPerson,
    }).eq('id', id);
    setIsEditing(false);
  };

  const handleRequest = async () => {
    if (!user) return alert('You must be logged in.');
    if (requestSent) return alert('You already sent a request!');
    await supabase.from('requests').insert({
      from_user: user.id,
      to_user: createdBy,
      roommate_id: id,
      status: 'pending',
    });
    setRequestSent(true);
    alert('Request sent!');
  };

  useEffect(() => {
    const check = async () => {
      if (!user) return;
      const { data } = await supabase.from('requests')
        .select('id')
        .eq('from_user', user.id)
        .eq('roommate_id', id);
      if (data?.length > 0) setRequestSent(true);
    };
    check();
  }, [user, id]);

  const menuRef = useRef(null);
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setShowMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative bg-gray-800 text-white p-4 rounded-lg shadow-md">
      {user?.id === createdBy && (
        <div className="absolute top-2 right-2" ref={menuRef}>
          <button onClick={() => setShowMenu(!showMenu)}>
            <EllipsisVertical className="w-5 h-5 text-blue-400" />
          </button>
          {showMenu && (
            <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-lg z-50 w-32">
              <button
                onClick={() => { setIsEditing(true); setShowMenu(false); }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-200">
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-200">
                Delete
              </button>
            </div>
          )}
        </div>
      )}

      {isEditing ? (
        <form onSubmit={handleUpdate} className="space-y-2 mt-2">
          <input className="w-full p-2 rounded bg-gray-700" value={flatName}
            onChange={e => setFlatName(e.target.value)} placeholder="Flat Name" />
          <input className="w-full p-2 rounded bg-gray-700" value={location}
            onChange={e => setLocation(e.target.value)} placeholder="Location" />
          <input type="number" className="w-full p-2 rounded bg-gray-700"
            value={totalMembers}
            onChange={e => setTotalMembers(Number(e.target.value))}
            placeholder="Total Members" />
          <input type="number" className="w-full p-2 rounded bg-gray-700"
            value={currentMembers}
            onChange={e => setCurrentMembers(Number(e.target.value))}
            placeholder="Current Members" />
          <input type="number" className="w-full p-2 rounded bg-gray-700"
            value={totalRent}
            onChange={e => setTotalRent(Number(e.target.value))}
            placeholder="Total Rent" />
          <input type="text" className="w-full p-2 rounded bg-gray-700"
            value={whatsapp}
            onChange={e => setWhatsapp(e.target.value)}
            placeholder="WhatsApp Number" />
          <input type="number" readOnly
            className="w-full p-2 rounded bg-gray-600 cursor-not-allowed"
            value={perPerson} placeholder="Per Person" />
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-500 px-3 py-1 rounded">Save</button>
            <button type="button" className="bg-gray-500 px-3 py-1 rounded"
              onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <h3 className="text-lg font-bold">🏠 {flatName || 'Flat Name Not Specified'}</h3>
          <p>📍 {location || 'Location not specified'}</p>
          <p>👥 Total Members: {totalMembers}</p>
          <p>➕ Required: {requiredMembers}</p>
          <p>💰 Per Person: ₹{perPerson}</p>
          <p>📦 Total Rent: ₹{totalRent}</p>
          <div className="mt-2 flex items-center justify-between">
            {whatsapp
              ? <a href={`https://wa.me/${whatsapp}`} target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 font-semibold">
                  👉 Join WhatsApp
                </a>
              : <p className="text-gray-400">No WhatsApp available</p>}
            {user && user.id !== createdBy && (
              <button onClick={handleRequest} disabled={requestSent}
                className={`ml-2 px-3 py-1 rounded-lg text-sm ${
                  requestSent
                    ? 'bg-gray-500 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600'
                } text-white`}>
                {requestSent ? 'Request Pending' : 'Send Request'}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}