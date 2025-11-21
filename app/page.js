import Header from "./components/Header";
import Hero from "./components/Hero";
import BookTable from "./components/BookTable";
import PopularCategory from "./components/PopularCategory";

export default function HomePage() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <BookTable />
      <PopularCategory />
      <footer className="bg-black text-gray-300 py-6 text-center">
        <p>© 2025 RESTAN. All rights reserved.</p>
      </footer>
    </main>
  );
}
