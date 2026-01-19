import { useState, useEffect } from "react";

// ✅ Your product images
const images = [
  "https://www.dropshipwebhosting.co.uk/image/data/product/main/SN099B_front.png",
  "https://www.dropshipwebhosting.co.uk/image/data/product/main/KO60_front.png",
  "https://www.dropshipwebhosting.co.uk/image/data/product/main/052L-00_front.png",
  "https://www.dropshipwebhosting.co.uk/image/data/product/main/DF120_front.png",
  "https://www.dropshipwebhosting.co.uk/image/data/product/main/DM8871_front.png",
];

export function Slider() {
  const [current, setCurrent] = useState(0);

  // ✅ Auto slide every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % images.length);
  };

  return (
    <div className="relative w-screen h-[400px] md:h-[500px] overflow-hidden">
      {images.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* ✅ Padded image container */}
          <div className="w-full h-full flex items-center justify-center bg-white p-8 md:p-12">
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* ✅ Improved overlay: gradient + blur + text shadow */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent  flex flex-col items-center justify-center text-center text-white p-4">
            <h2 className="text-3xl md:text-5xl font-heading mb-2 drop-shadow-lg">
              Premium Supplements
            </h2>
            <p className="text-lg md:text-xl mb-4 max-w-xl drop-shadow-md">
              Support your health & well-being naturally with VitaEssence.
            </p>
            <a
              href="/products"
              className="bg-primary hover:bg-teal-800 text-white font-semibold px-5 py-2 rounded transition drop-shadow"
            >
              Shop Now
            </a>
          </div>
        </div>
      ))}

      {/* ✅ Manual arrows */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded hover:bg-black/70 transition"
      >
        &#8592;
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded hover:bg-black/70 transition"
      >
        &#8594;
      </button>
    </div>
  );
}
