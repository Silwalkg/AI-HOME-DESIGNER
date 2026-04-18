import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

export default function UploadZone({ uploadedImage, onUpload }) {
  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        toast.error("Please upload a valid image file (JPG, PNG, WEBP) under 10MB");
        return;
      }

      const file = acceptedFiles[0];
      if (!file) return;

      const preview = URL.createObjectURL(file);
      onUpload({ file, preview });
      toast.success("Photo uploaded!");
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  if (uploadedImage) {
    return (
      <div className="relative group rounded-xl overflow-hidden border border-white/10 animate-fade-in">
        <img
          src={uploadedImage.preview}
          alt="Uploaded room"
          className="w-full max-h-72 object-cover"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => onUpload(null)}
            className="glass rounded-xl px-5 py-2.5 text-sm font-medium hover:bg-white/20 transition-colors"
          >
            🔄 Change Photo
          </button>
        </div>
        {/* Label */}
        <div className="absolute top-3 left-3 glass rounded-lg px-3 py-1 text-xs text-white/80">
          ✅ Room photo ready
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`
        relative border-2 border-dashed rounded-xl p-10 text-center cursor-pointer
        transition-all duration-200 group
        ${
          isDragActive
            ? "border-brand-400 bg-brand-900/20 scale-[1.01]"
            : "border-white/20 hover:border-brand-500/60 hover:bg-white/5"
        }
      `}
    >
      <input {...getInputProps()} />

      <div className="space-y-4">
        {/* Icon */}
        <div
          className={`
          w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-3xl
          transition-all duration-200
          ${isDragActive ? "bg-brand-500/30 scale-110" : "bg-white/5 group-hover:bg-brand-900/30"}
        `}
        >
          {isDragActive ? "📸" : "🖼️"}
        </div>

        <div>
          <p className="text-white/80 font-medium text-lg">
            {isDragActive ? "Drop your photo here!" : "Drag & drop your room photo"}
          </p>
          <p className="text-white/40 text-sm mt-1">
            or{" "}
            <span className="text-brand-400 hover:text-brand-300 underline underline-offset-2">
              click to browse
            </span>
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-white/30">
          <span>JPG, PNG, WEBP</span>
          <span>•</span>
          <span>Max 10MB</span>
          <span>•</span>
          <span>Any room type</span>
        </div>
      </div>
    </div>
  );
}
