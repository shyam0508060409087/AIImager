"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, Image as ImageIcon } from "lucide-react";

interface ImageUploaderProps {
    onUpload: (file: File) => void;
}

export default function ImageUploader({ onUpload }: ImageUploaderProps) {
    const [preview, setPreview] = useState<string | null>(null);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            const file = acceptedFiles[0];
            setPreview(URL.createObjectURL(file));
            onUpload(file);
        }
    }, [onUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.tiff']
        },
        maxFiles: 1
    });

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                {...getRootProps()}
                className={`relative border border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[350px]
          ${isDragActive ? 'border-museum-gold bg-museum-gold/10' : 'border-museum-charcoal hover:border-museum-gold/40 bg-museum-charcoal/30'}`}
            >
                <input {...getInputProps()} />

                {preview ? (
                    <div className="relative w-full h-full max-h-[400px] rounded-lg overflow-hidden group flex justify-center items-center">
                        <img
                            src={preview}
                            alt="Preview"
                            className="max-w-full max-h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <p className="text-white font-medium flex items-center gap-2">
                                <ImageIcon size={20} />
                                Click or drag to replace
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-museum-parchment/60 py-12">
                        <div className="w-16 h-16 rounded-full bg-museum-dark border border-museum-charcoal flex items-center justify-center mb-6 text-museum-gold/90 shadow-lg shadow-black/50">
                            <UploadCloud size={32} />
                        </div>
                        <h3 className="text-2xl font-display font-medium text-museum-parchment mb-3">
                            Upload Original Artwork
                        </h3>
                        <p className="text-sm mb-8 max-w-sm text-center opacity-80 leading-relaxed">
                            Drag & drop a damaged painting or photograph, or click to browse. Supported formats: JPG, PNG, TIFF. Max size 20MB.
                        </p>
                        <div className="px-6 py-2.5 rounded-full border border-museum-gold/40 bg-museum-dark hover:bg-museum-charcoal hover:border-museum-gold transition-all text-sm font-medium text-museum-gold">
                            Select File
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
