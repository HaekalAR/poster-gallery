import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";

const posters = [
  { id: 1, src: "/Poster-1.jpeg", alt: "Adel" },
  { id: 2, src: "/Poster-2.jpeg", alt: "Kaysa" },
  { id: 3, src: "/Poster-3.jpeg", alt: "Rafi" },
  { id: 4, src: "/Poster-4.jpeg", alt: "Haekal" },
  { id: 5, src: "/Poster-5.jpeg", alt: "Ardanu" },
  { id: 6, src: "/Poster-6.png", alt: "Fidel" },
];

const Home = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="w-full h-fit bg-[#101010] transition-all duration-200">
      <Header />

      <div className="w-full min-h-screen flex items-center justify-center px-7">
        <div className="grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 place-items-center gap-2">
          {posters.map((poster) => (
            <motion.img
              key={poster.id}
              layoutId={`poster-${poster.id}`}
              src={poster.src}
              alt={poster.alt}
              className="lg:w-64 md:w-52 aspect-2/3 cursor-pointer object-cover rounded-md"
              onClick={() => setSelected(poster)}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.2 }}
            />
          ))}
        </div>
      </div>

      {/* Modal overlay */}
      <AnimatePresence>
        {selected && (
          <>
            {/* backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/80 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />

            {/* poster expanded */}
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <motion.img
                layoutId={`poster-${selected.id}`}
                src={selected.src}
                alt={selected.alt}
                className="max-h-[90vh] max-w-[90vw] object-contain rounded-md pointer-events-auto"
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            </div>

            {/* tombol close */}
            <motion.button
              className="fixed top-5 right-5 z-50 text-white/60 hover:text-white text-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              ✕
            </motion.button>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;