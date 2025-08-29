import { useState, useEffect } from "react";

export default function FilterBar({ value, onChange }) {
  const [local, setLocal] = useState(value);

  useEffect(() => setLocal(value), [value]);

  function update(patch) {
    const next = { ...local, ...patch };
    setLocal(next);
    onChange?.(next);
  }

  return (
    <div className="rounded-xl bg-white border p-4 grid gap-3 md:grid-cols-5">
      <div className="col-span-2">
        <label className="text-xs text-gray-500">Search area</label>
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Potheri, Guduvanchery..."
          value={local.q || ""}
          onChange={(e) => update({ q: e.target.value })}
        />
      </div>

      <div>
        <label className="text-xs text-gray-500">Type</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={local.type}
          onChange={(e) => update({ type: e.target.value })}
        >
          <option value="Any">Any</option>
          <option value="Flat">Flat</option>
          <option value="PG">PG</option>
          <option value="Roommate">Roommate</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-gray-500">Gender</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={local.gender}
          onChange={(e) => update({ gender: e.target.value })}
        >
          <option value="Any">Any</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-gray-500">Max Rent (₹)</label>
        <input
          type="number"
          className="w-full border rounded px-3 py-2"
          value={local.maxRent}
          onChange={(e) => update({ maxRent: Number(e.target.value || 0) })}
        />
      </div>

      <div className="md:col-span-2">
        <label className="text-xs text-gray-500">Max Distance (km) from campus</label>
        <input
          type="number"
          className="w-full border rounded px-3 py-2"
          value={local.maxKm}
          onChange={(e) => update({ maxKm: Number(e.target.value || 0) })}
        />
      </div>

      <div className="flex items-center gap-3">
        <label className="text-xs text-gray-500">Amenities</label>
        <label className="text-sm"><input type="checkbox" checked={!!local.wifi} onChange={e=>update({wifi:e.target.checked})}/> Wi-Fi</label>
        <label className="text-sm"><input type="checkbox" checked={!!local.food} onChange={e=>update({food:e.target.checked})}/> Food</label>
        <label className="text-sm"><input type="checkbox" checked={!!local.ac} onChange={e=>update({ac:e.target.checked})}/> AC</label>
      </div>
    </div>
  );
}
