import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const stats = [
    { value: '500+', label: 'Installations réalisées', icon: '☀️' },
    { value: '15', label: "Années d'expérience", icon: '⭐' },
    { value: '98%', label: 'Clients satisfaits', icon: '😊' },
    { value: '24/7', label: 'Support disponible', icon: '🛟' },
  ];

  const values = [
    {
      title: 'Écologie',
      description: 'Engagés pour la transition énergétique et la protection de l\'environnement.',
      icon: '🌱',
    },
    {
      title: 'Qualité',
      description: 'Matériaux premium et installation par des professionnels certifiés.',
      icon: '✨',
    },
    {
      title: 'Proximité',
      description: 'Accompagnement personnalisé et suivi de votre projet de A à Z.',
      icon: '🤝',
    },
    {
      title: 'Innovation',
      description: 'Technologies de pointe pour optimiser votre production d\'énergie.',
      icon: '🚀',
    },
  ];

  return (
    <section id="apropos" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            À propos de <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Solaire Pro</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Une SCOP (Société Coopérative et Participative) spécialisée dans l'énergie photovoltaïque, 
            alliant expertise technique et valeurs coopératives pour un avenir énergétique durable.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm lg:text-base text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80"
              alt="Équipe Solaire Pro"
              className="rounded-2xl shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-xl flex items-center justify-center text-5xl"
              initial={{ opacity: 0, rotate: -10 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ rotate: 5 }}
            >
              ☀️
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              Notre mission
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Chez Solaire Pro, nous croyons que l'énergie solaire doit être accessible à tous. 
              En tant que SCOP, nous mettons l'humain au cœur de nos préoccupations et partageons 
              les bénéfices avec nos salariés associés.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Notre expertise technique alliée à nos valeurs coopératives nous permet d'offrir 
              des solutions sur mesure, du conseil à l'installation, en passant par la maintenance.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Découvrir notre histoire
            </motion.button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="text-5xl mb-4 text-center">{value.icon}</div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {value.title}
              </h4>
              <p className="text-gray-600 text-sm text-center">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
