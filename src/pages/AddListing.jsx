import { useState } from "react";
import { db, storage } from "../assets/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function AddListing() {
  const [form, setForm] = useState({
    title: "",
    location: "",
    type: "Flat",
    rent: "",
    gender: "Any",
    wifi: false, food: false, ac: false,
    lat: "", lng: "",
    desc: ""
  });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const update = (patch) => setForm((f) => ({ ...f, ...patch }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      let imageUrls = [];
      if (file) {
        const id = crypto.randomUUID();
        const r = ref(storage, `listingImages/${id}-${file.name}`);
        await uploadBytes(r, file);
        imageUrls = [await getDownloadURL(r)];
      }
      const doc = {
        title: form.title.trim(),
        location: form.location.trim(),
        type: form.type,
        rent: Number(form.rent || 0),
        gender: form.gender,
        chips: { wifi: form.wifi, food: form.food, ac: form.ac },
        imageUrls,
        geo: (form.lat && form.lng) ? { lat: Number(form.lat), lng: Number(form.lng) } : null,
        description: form.desc.trim(),
        createdAt: serverTimestamp(),
        createdBy: null, // set uid if you use auth
      };
      await addDoc(collection(db, "listings"), doc);
      alert("Listing added!");
      setForm({ title:"", location:"", type:"Flat", rent:"", gender:"Any", wifi:false, food:false, ac:false, lat:"", lng:"", desc:"" });
      setFile(null);
    } catch (e) {
      console.error(e);
      alert(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Post a listing</h2>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border rounded px-3 py-2" placeholder="Title" value={form.title} onChange={e=>update({title:e.target.value})}/>
        <input className="w-full border rounded px-3 py-2" placeholder="Area / Location" value={form.location} onChange={e=>update({location:e.target.value})}/>
        <div className="grid grid-cols-2 gap-3">
          <select className="border rounded px-3 py-2" value={form.type} onChange={e=>update({type:e.target.value})}>
            <option>Flat</option><option>PG</option><option>Roommate</option>
          </select>
          <select className="border rounded px-3 py-2" value={form.gender} onChange={e=>update({gender:e.target.value})}>
            <option>Any</option><option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <input type="number" className="w-full border rounded px-3 py-2" placeholder="Rent (₹)" value={form.rent} onChange={e=>update({rent:e.target.value})}/>
        <textarea className="w-full border rounded px-3 py-2" rows="3" placeholder="Description" value={form.desc} onChange={e=>update({desc:e.target.value})}/>
        <div className="flex gap-4">
          <label><input type="checkbox" checked={form.wifi} onChange={e=>update({wifi:e.target.checked})}/> Wi-Fi</label>
          <label><input type="checkbox" checked={form.food} onChange={e=>update({food:e.target.checked})}/> Food</label>
          <label><input type="checkbox" checked={form.ac} onChange={e=>update({ac:e.target.checked})}/> AC</label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input className="border rounded px-3 py-2" placeholder="Latitude (optional)" value={form.lat} onChange={e=>update({lat:e.target.value})}/>
          <input className="border rounded px-3 py-2" placeholder="Longitude (optional)" value={form.lng} onChange={e=>update({lng:e.target.value})}/>
        </div>
        <input type="file" onChange={(e)=>setFile(e.target.files?.[0] || null)} />
        <button disabled={busy} className="w-full bg-green-600 text-white rounded px-4 py-2">
          {busy ? "Adding..." : "Add Room"}
        </button>
      </form>
    </div>
  );
}
