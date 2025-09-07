export default function Footer() {
    return (
      <footer className="bg-gray-300 text-black px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between">
          
          {/* Left Section - Logo & Tagline */}
          <div className="mb-6 md:mb-0 mt-2">
            <h2 className="text-2xl font-bold">SOIL</h2>
            <p className="text-lg">Spark of Indian Love</p>
          </div>
  
          {/* Middle Section - Links */}
          <div className="grid grid-cols-3 gap-6 md:gap-12">
            <div className="space-y-2 my-2">
              <p className="font-medium">Founders</p>
              <p>Lorem</p>
              <p>Sum</p>
            </div>
            <div className="space-y-2 my-2">
              <p className="font-medium">Events</p>
              <p>Dim</p>
            </div>
            <div className="space-y-2">
                <button className="bg-white text-black px-4 py-2 rounded shadow hover:bg-gray-200">
                Donate
                </button>
            </div>
        
          </div>
        </div>
  
        {/* Bottom Footer Line */}
        <div className="mt-8 text-center text-sm">
          FOOTER STUFFS – Lorem Ipsum is simply dummy text of the printing
        </div>
      </footer>
    );
  }