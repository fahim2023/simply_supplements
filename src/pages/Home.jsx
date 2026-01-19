import { Slider } from "../Components/Slider";
import { InfoCards } from "../Components/InfoCards";

export function Home() {
  return (
    <main className="font-sans bg-secondary min-h-screen pt-44 px-4 flex flex-col items-center text-center">
      <h1 className="font-heading text-4xl md:text-5xl text-primary mb-4">
        Welcome to VitaEssence
      </h1>
      <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl">
        Discover our premium supplements for a healthier, more vibrant you.
      </p>
      <Slider />

      <div>
        <InfoCards />
      </div>
    </main>
  );
}
