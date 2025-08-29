import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../assets/lib/firebase";
import ListingCard from "../components/ListingCard";

export default function Listings() {
  const [listings, setListings] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "listings"), orderBy("createdAt","desc"));
    return onSnapshot(q, (snap) => setListings(snap.docs.map(d => ({ id:d.id, ...d.data() }))));
  }, []);
  return (
    <main className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-extrabold mb-6">All listings</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map(l => <ListingCard key={l.id} {...l} />)}
      </div>
    </main>
  );
}

