import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function seedRoommates() {
  const data = [
    { name: "Karthik", gender: "Male", budget: 6000, area: "Potheri", year: "2nd Year", note: "Veg preferred", whatsapp: "919999999101" },
    { name: "Priya", gender: "Female", budget: 7000, area: "Gate 3", year: "3rd Year", note: "Need WiFi", whatsapp: "919999999102" },
  ];
  for (const r of data) {
    await addDoc(collection(db, "roommates"), { ...r, createdAt: serverTimestamp(), createdBy: null });
  }
  return true;
}
