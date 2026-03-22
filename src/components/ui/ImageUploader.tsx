import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ImageUploader({ label, defaultImage, onImageChange }: any) {
  const [preview, setPreview] = useState(defaultImage);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    await new Promise(r => setTimeout(r, 1500));
    const url = URL.createObjectURL(file);
    setPreview(url);
    onImageChange(url);
    setUploading(false);
  };

  return (
    <div className="w-full">
      <label className="block text-xs font-bold text-neutral-500 uppercase mb-2">{label}</label>
      <div className="relative w-full aspect-video rounded-xl border-2 border-dashed border-neutral-800 bg-neutral-900/50 hover:border-neutral-600 transition-all overflow-hidden group">
        <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])} accept="image/*" />
        {preview ? (
          <img src={preview} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-500 flex-col gap-2">
            {uploading ? <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full"/> : <span>Arraste uma imagem</span>}
          </div>
        )}
      </div>
    </div>
  );
}
