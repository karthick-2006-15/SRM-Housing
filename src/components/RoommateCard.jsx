export default function RoommateCard({ roommate }) {
  const { name, gender, budget, area, year, note, whatsapp } = roommate;
  return (
    <div className="rounded-xl border p-4 bg-white shadow-sm">
      <div className="font-semibold text-lg">{name}</div>
      <div className="text-sm opacity-70">{year} • {gender}</div>
      <div className="mt-2">Budget: ₹{budget}</div>
      <div className="opacity-80">Area: {area}</div>
      <p className="mt-2 text-sm">{note}</p>
      <a
        className="inline-block mt-3 px-3 py-2 rounded-md bg-green-500 text-white"
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>
    </div>
  );
}
