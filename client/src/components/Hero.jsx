export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center h-screen space-y-4"
    >
      <h2 className="text-4xl font-medium">Our Mission</h2>
      <p className="text-2xl text-center w-[90vw] md:w-[70vw] lg:w-[50vw]">
        <b>Soil Spark of Indian Love (SOIL)</b> is a nonprofit organization
        rooted in Eastvale, CA, dedicated to celebrating culture and building
        community. Through vibrant festivals, cultural showcases, music, dance,
        food, and family-friendly gatherings, SOIL brings the beauty and
        diversity of Indian traditions to life. Our events are open to everyone
        in Eastvale and surrounding areas, creating opportunities for neighbors
        to connect, share experiences, and learn from one another. By sparking
        joy and togetherness, SOIL helps weave a stronger, more inclusive
        community where every resident feels welcome and inspired.
      </p>
      <button className="px-4 py-2 text-xl bg-slate-300 rounded hover:bg-slate-400 cursor-pointer transition-all duration-300">
        Donate
      </button>
    </section>
  );
}
