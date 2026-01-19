import { Truck } from "lucide-react"; // optional icon

export function InfoCards() {
  const cards = [
    {
      title: "Free UK Delivery",
      text: "We offer free, fast delivery anywhere in the UK, with no hidden fees and no minimum spend. Shopping made simple and affordable.",
      icon: (
        // <svg
        //   xmlns="http://www.w3.org/2000/svg"
        //   className="w-12 h-12 text-primary mb-4"
        //   fill="none"
        //   viewBox="0 0 24 24"
        //   stroke="currentColor"
        //   strokeWidth={2}
        // >
        //   <path
        //     strokeLinecap="round"
        //     strokeLinejoin="round"
        //     d="M3 10h13M3 6h13M3 14h13m3 0l-4 4m0 0l-4-4m4 4V4"
        //   />
        // </svg>
        <Truck className="w-12 h-12 text-primary mb-4" />
      ),
    },
    {
      title: "Premium Quality",
      text: "All our supplements are produced using top-grade ingredients and rigorous quality control, ensuring you get the very best for your health.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-primary mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6l3.09 6.26L22 13l-5 4.87L18.18 22 12 18.27 5.82 22 7 17.87 2 13l6.91-1.74L12 6z"
          />
        </svg>
      ),
    },
    {
      title: "Dedicated Support",
      text: "Our friendly customer support team is here 7 days a week to assist you with any questions, from orders to advice about our products.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-primary mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.364 5.636a9 9 0 11-12.728 0M12 7v5l3 3"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 grid gap-8 md:grid-cols-3">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg p-8 text-center transition"
        >
          {card.icon}
          <h3 className="font-heading text-xl font-semibold text-primary mb-3">
            {card.title}
          </h3>
          <p className="text-gray-700 leading-relaxed">{card.text}</p>
        </div>
      ))}
    </section>
  );
}
