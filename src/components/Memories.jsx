const Memories = () => {
  const photos = [
    { url: "/assets/photo1.jpg", date: "Jan 2025", title: "The First Date" },
    { url: "/assets/photo2.jpg", date: "Dec 2025", title: "Winning that Hackathon" },
  ];

  return (
    <div className="py-20 bg-white overflow-hidden">
      <h2 className="text-4xl font-bold text-center mb-10">Our Moments</h2>
      <div className="flex space-x-4 animate-scroll px-4">
        {photos.map((pic, i) => (
          <div key={i} className="min-w-[300px] h-[400px] relative rounded-xl overflow-hidden shadow-2xl">
            <img src={pic.url} alt={pic.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent w-full text-white">
              <p className="text-sm italic">{pic.date}</p>
              <h4 className="text-lg font-bold">{pic.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};