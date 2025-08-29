export default function ListingCard({ item }) {
  const { title, rent, location, type, chips = {}, imageUrls = [], gender } = item;
  const img = imageUrls[0] || "/vite.svg";
  return (
    <div className="rounded-xl border bg-white overflow-hidden shadow-sm">
      <img src={img} alt={title} className="h-40 w-full object-cover" />
      <div className="p-3 space-y-2">
        <div className="text-sm text-gray-500">{type} • {gender || "Any"}</div>
        <div className="font-semibold">{title}</div>
        <div className="text-gray-600 text-sm">{location}</div>
        <div className="font-bold">₹{rent?.toLocaleString?.()}</div>
        <div className="flex gap-2 text-xs text-gray-600">
          {chips?.wifi && <span className="px-2 py-0.5 bg-gray-100 rounded">Wi-Fi</span>}
          {chips?.food && <span className="px-2 py-0.5 bg-gray-100 rounded">Food</span>}
          {chips?.ac && <span className="px-2 py-0.5 bg-gray-100 rounded">AC</span>}
        </div>
      </div>
    </div>
  );
}

