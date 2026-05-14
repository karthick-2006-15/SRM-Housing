import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/AuthContext';

export default function AddRoommate() {
  const { user } = useAuth();
  const [flatName, setFlatName] = useState('');
  const [location, setLocation] = useState('');
  const [gender, setGender] = useState('');
  const [currentMembers, setCurrentMembers] = useState('');
  const [totalMembers, setTotalMembers] = useState('');
  const [totalRent, setTotalRent] = useState('');
  const [perPerson, setPerPerson] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  const handleCalculation = (rent, members) => {
    if (rent && members > 0) setPerPerson(Math.round(rent / members));
    else setPerPerson('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from('roommates').insert({
      flat_name: flatName,
      location,
      gender,
      current_members: Number(currentMembers),
      total_members: Number(totalMembers),
      total_rent: Number(totalRent),
      per_person: perPerson || null,
      whatsapp: whatsapp ? `+91${whatsapp}` : null,
      created_by: user.id,
    });
    setFlatName(''); setLocation(''); setGender('');
    setCurrentMembers(''); setTotalMembers('');
    setTotalRent(''); setPerPerson(''); setWhatsapp('');
    alert('Roommate added!');
  };

  return (
    <div className="max-w-lg mx-auto bg-gray-800 p-6 rounded-xl text-white shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Need a Roommate?</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="text" placeholder="Flat Name" value={flatName}
          onChange={e => setFlatName(e.target.value)}
          className="w-full p-3 rounded bg-gray-700" required />
        <input type="text" placeholder="Location" value={location}
          onChange={e => setLocation(e.target.value)}
          className="w-full p-3 rounded bg-gray-700" required />
        <select value={gender} onChange={e => setGender(e.target.value)}
          className="w-full p-3 rounded bg-gray-700" required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input type="number" placeholder="Current Members" value={currentMembers}
          onChange={e => setCurrentMembers(e.target.value)}
          className="w-full p-3 rounded bg-gray-700" required />
        <input type="number" placeholder="Total Members" value={totalMembers}
          onChange={e => { setTotalMembers(e.target.value); handleCalculation(totalRent, e.target.value); }}
          className="w-full p-3 rounded bg-gray-700" required />
        <input type="number" placeholder="Total Rent (₹)" value={totalRent}
          onChange={e => { setTotalRent(e.target.value); handleCalculation(e.target.value, totalMembers); }}
          className="w-full p-3 rounded bg-gray-700" required />
        <input type="number" placeholder="Per Person Share (₹)" value={perPerson}
          readOnly className="w-full p-3 rounded bg-gray-600 text-gray-300 cursor-not-allowed" />
        <div className="flex items-center w-full">
          <span className="px-3 py-3 bg-white/30 rounded-l-lg text-gray-900 font-semibold">+91</span>
          <input type="text" placeholder="WhatsApp Number" value={whatsapp}
            onChange={e => setWhatsapp(e.target.value.replace(/\D/g, ''))}
            className="flex-1 p-3 rounded-r-lg bg-white/20" />
        </div>
        <button type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">
          Add Roommate
        </button>
      </form>
    </div>
  );
}