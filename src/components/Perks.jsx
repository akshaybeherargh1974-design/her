const Perks = () => {
  const perks = [
    { title: "24/7 Tech Support", desc: "Your personal MERN stack developer for life." },
    { title: "Gifts & Surprises", desc: "Expert at choosing earrings and surprise deployments." },
    { title: "One Piece Marathons", desc: "We can argue about Zoro vs. Robin ships forever." },
    { title: "Infinite Snacks", desc: "Always down for a 2 AM food run." }
  ];

  return (
    <div className="py-20 bg-valentine-light px-10">
      <h2 className="text-4xl font-bold text-valentine-red text-center mb-10 italic">Perks of Being My Valentine</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {perks.map((perk, i) => (
          <div key={i} className="p-6 bg-white rounded-2xl shadow-lg border-2 border-transparent hover:border-valentine-pink transition-all transform hover:scale-105">
            <h3 className="text-xl font-bold text-valentine-red mb-2">{perk.title}</h3>
            <p className="text-gray-600">{perk.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};