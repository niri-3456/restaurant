export default function BookTable() {
  return (
    <section
      id="book"
      className="w-full flex flex-col md:flex-row justify-center items-start gap-10 py-20 px-6 bg-black"
    >
      {/* BOOK TABLE FORM */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full md:w-1/3">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-yellow-700 text-white p-4 rounded-full">
            <span className="text-2xl">🍴</span>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-center mb-6">Book a Table</h3>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Phone"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <select className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500">
            <option>1 Person</option>
            <option>2 Persons</option>
            <option>3 Persons</option>
            <option>4 Persons</option>
          </select>

          <input
            type="date"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <select className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-500">
            <option>12:00 PM</option>
            <option>1:00 PM</option>
            <option>2:00 PM</option>
            <option>7:00 PM</option>
          </select>

          <button
            type="submit"
            className="bg-yellow-700 text-white py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
          >
            Book A Table
          </button>
        </form>
      </div>
    </section>
  );
}
