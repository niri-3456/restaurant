import Image from "next/image";

export default function PopularCategory() {
  return (
    <section className="width-full py-20 px-6 bg-black">
      <h2 className="text-3xl font-bold mb-8 text-center md:text-left">
        Our Popular Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Cheeseburger.jpg"
            alt="burger"
            width={400}
            height={250}
            className="object-cover w-full h-56"
          />
          <div className="p-4 text-left">
            <p className="text-sm text-gray-500">Main Dishes</p>
            <h3 className="text-lg font-semibold">burger</h3>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img
            src="https://d3m7xw68ay40x8.cloudfront.net/assets/2023/12/JAN24-Recipes_Hot-Cocoa-Fudge-Brownies-1__MattHulsman.jpg"
            alt="hot chocolate fudge"
            width={400}
            height={250}
            className="object-cover width-full h-56"
          />
          <div className="p-4 text-left">
            <p className="text-sm text-gray-500">Desserts</p>
            <h3 className="text-lg font-semibold">hot chocolate fudge</h3>
          </div>
        </div>


        <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img
            src="https://www.superhealthykids.com/wp-content/uploads/2021/10/best-veggie-pizza-featured-image-square-2.jpg"
            alt="pizza"
            width={400}
            height={250}
            className="object-cover w-full h-56"
          />
          <div className="p-4 text-left">
            <p className="text-sm text-gray-500"></p>
            <h3 className="text-lg font-semibold">pizza</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
<div className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
          <img
            src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.istockphoto.com%2Fphotos%2Ffried-chicken&psig=AOvVaw2ErnU9CHn1djlhxDXxV23m&ust=1762358627478000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLixhtTv2JADFQAAAAAdAAAAABAE"
            alt="Fried chicken"
            width={400}
            height={250}
            className="object-cover width-full h-56"
          />
          <div className="p-4 text-left">
            <p className="text-sm text-gray-500">famous dish</p>
            <h3 className="text-lg font-semibold">Fried chicken</h3>
          </div>
        </div>
