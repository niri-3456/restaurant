import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center bg-black">
      <img
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
        alt="Restaurant background"
        className="object-cover brightness-50 -z-10"
        priority
      />

      <div className="text-white z-10">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          Best Restaurant
        </h2>
        <p className="text-lg mb-8">Serving delicious food since 1865 </p>
        <Button text="Book a Table" href="#book" />
      </div>
    </section>
  );
}
