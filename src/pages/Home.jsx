import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, orderBy, query, where, limit } from "firebase/firestore";
import { db } from "../assets/lib/firebase";
import FilterBar from "../components/FilterBar";
import ListingCard from "../components/ListingCard";

// campus location (SRM Kattankulathur main gate approx)
const CAMPUS = { lat: 12.8235, lng: 80.0453 };

function km(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export default function Home() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    q: "",
    type: "Any",
    gender: "Any",
    maxRent: 0,
    maxKm: 0,
    wifi: false,
    food: false,
    ac: false,
  });

  useEffect(() => {
    (async () => {
      setLoading(true);
      // Basic query from Firestore (use simple constraints; we’ll refine client-side)
      const base = collection(db, "listings");
      const qRef = query(base, orderBy("createdAt", "desc"), limit(50));
      const snap = await getDocs(qRef);
      setList(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(() => {
    return list.filter((it) => {
      // text search on location/title
      const q = filters.q?.trim().toLowerCase();
      if (q) {
        const hay = `${it.title||""} ${it.location||""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.type !== "Any" && it.type !== filters.type) return false;
      if (filters.gender !== "Any" && it.gender !== filters.gender) return false;
      if (filters.maxRent > 0 && Number(it.rent || 0) > filters.maxRent) return false;
      // amenities
      if (filters.wifi && !it.chips?.wifi) return false;
      if (filters.food && !it.chips?.food) return false;
      if (filters.ac && !it.chips?.ac) return false;
      // distance
      if (filters.maxKm > 0 && it.geo?.lat && it.geo?.lng) {
        const d = km(CAMPUS, { lat: it.geo.lat, lng: it.geo.lng });
        if (d > filters.maxKm) return false;
      }
      return true;
    });
  }, [list, filters]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <header className="text-center space-y-2">
        <h1 className="text-3xl md:text-5xl font-extrabold">Find flats, PGs & roommates near campus</h1>
        <p className="text-gray-600">Search, filter, and connect with students.</p>
      </header>

      <FilterBar value={filters} onChange={setFilters} />

      {loading ? (
        <div className="text-center text-gray-500 py-16">Loading listings…</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ListingCard key={item.id} item={item} />
          ))}
          {!filtered.length && (
            <div className="col-span-full text-center text-gray-500 py-16">
              No matches. Try widening filters.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
