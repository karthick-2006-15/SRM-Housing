import { useState } from "react";
import { storage } from "../lib/firebase";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export default function UploadFile() {
  const [progress, setProgress] = useState(0);
  const [url, setUrl] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const storageRef = ref(storage, `uploads/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        // Track progress %
        const percent = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(Math.round(percent));
      },
      (error) => {
        console.error("❌ Upload failed:", error);
      },
      async () => {
        // Get download URL after success
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        setUrl(downloadURL);
        alert("✅ Upload successful!");
      }
    );
  };

  return (
    <div className="p-4">
      <input type="file" onChange={handleUpload} />
      {progress > 0 && <p>Upload Progress: {progress}%</p>}
      {url && (
        <p>
          File URL:{" "}
          <a href={url} target="_blank" rel="noopener noreferrer">
            {url}
          </a>
        </p>
      )}
    </div>
  );
}
