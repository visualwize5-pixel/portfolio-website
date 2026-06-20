import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ExternalLink } from 'lucide-react';

const categories = ['All', 'Branding', 'UI/UX', 'Illustration', 'Print'];

const projects = [
  {
    title: 'Ember Coffee Co.',
    category: 'Branding',
    image: 'https://images.pexels.com/photos/3243/pen-notes-paper-preview.jpg?auto=compress&cs=tinysrgb&w=600',
    description: 'Complete brand identity for artisan coffee roaster',
  },
  {
    title: 'Pulse Fitness App',
    category: 'UI/UX',
    image: 'https://images.pexels.com/photos/1966446/pexels-photo-1966446.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Mobile app design for fitness tracking platform',
  },
  {
    title: 'Wildlands Editorial',
    category: 'Illustration',
    image: 'https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Illustrated editorial series for nature magazine',
  },
  {
    title: 'Noir Fragrances',
    category: 'Branding',
    image: 'https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Luxury fragrance brand identity and packaging',
  },
  {
    title: 'CloudSync Dashboard',
    category: 'UI/UX',
    image: 'https://images.pexels.com/photos/574070/pexels-photo-574070.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Analytics dashboard for SaaS platform',
  },
  {
    title: 'Verdant Tea Packaging',
    category: 'Print',
    image: 'https://images.pexels.com/photos/1414118/pexels-photo-1414118.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Packaging design for organic tea collection',
  },
];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const { ref, isInView } = useInView();

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary-500/5 rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-primary-400 font-medium text-sm tracking-wider uppercase mb-4">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Selected <span className="gradient-text">works</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white/5 text-dark-400 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="text-primary-400 text-xs font-medium uppercase tracking-wider mb-2">
                    {p.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-1">{p.title}</h3>
                  <p className="text-dark-300 text-sm mb-3">{p.description}</p>
                  <div className="flex items-center gap-2 text-primary-400 text-sm font-medium">
                    View Project <ExternalLink size={14} />
                  </div>
                </div>
                {/* Always-visible subtle overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-dark-950/70 to-transparent group-hover:opacity-0 transition-opacity" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
