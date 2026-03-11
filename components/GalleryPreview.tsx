"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { galleryImages } from "@/data/gallery";

export default function GalleryPreview() {
  const [selected, setSelected] = useState<(typeof galleryImages)[0] | null>(null);

  return (
    <section id="gallery" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-cyan-400 uppercase tracking-widest">Memories</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-2">
            Our <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto">
            A collection of treasured moments from our four incredible years together.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              onClick={() => setSelected(img)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                i === 0 || i === 4 ? "col-span-2 row-span-2" : ""
              }`}
              style={{ height: i === 0 || i === 4 ? "400px" : "200px" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="flex items-center gap-2 text-white">
                  <ZoomIn size={16} />
                  <span className="text-sm font-medium">{img.alt}</span>
                </div>
              </div>
              <div className="absolute top-3 right-3 glass rounded-full px-2 py-1 text-xs text-white/70 opacity-0 group-hover:opacity-100 transition-opacity">
                {img.year}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selected.src.replace("w=600", "w=1200")}
                  alt={selected.alt}
                  className="w-full rounded-2xl object-cover max-h-[80vh]"
                />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 glass rounded-full p-2 hover:bg-white/20 transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="glass rounded-xl p-3 mt-3 flex justify-between items-center">
                  <span className="text-white font-medium">{selected.alt}</span>
                  <span className="text-white/50 text-sm">{selected.year} • {selected.category}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
