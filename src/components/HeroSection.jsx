const HeroSection = () => (
  <section className="w-full relative h-[350px] md:h-[450px] flex items-center justify-center">
    <img
      src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1500&q=80"
      alt="Beautiful Beach Hero"
      className="absolute inset-0 w-full h-full object-cover object-center z-0"
      draggable="false"
    />
    <div className="absolute inset-0 bg-black/60 z-10" />
    <div className="relative z-20 flex flex-col items-center justify-center w-full h-full">
      <h1 className="text-white text-4xl md:text-5xl font-bold text-center drop-shadow-lg">
        The best e-commerce website for all your needs
      </h1>
    </div>
  </section>
);

export default HeroSection;
