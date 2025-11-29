"use client";
import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-fit bg-gray-50 text-gray-900">
      <header className="flex items-center justify-between px-6 py-4 shadow-sm bg-white">
        <h1 className="text-2xl font-bold">FoodXpress</h1>
        <nav className="flex gap-6 text-lg">
          <Link href="#menu">Menu</Link>
          <Link href="#offers">Offers</Link>
          <Link href="#contact">Contact</Link>
        </nav>
      </header>

      <section className="px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Fresh Food Delivered To Your Doorstep
          </h2>
          <p className="text-lg mt-4 text-gray-700">
            Order from your favorite restaurants and get fast delivery in minutes.
          </p>
          <div className="mt-6 flex gap-4">
            <Link
              href="#menu"
              className="px-6 py-3 bg-red-600 text-white rounded-xl text-lg hover:bg-red-700"
            >
              Order Now
            </Link>
            <Link
              href="#offers"
              className="px-6 py-3 bg-white text-red-600 border border-red-600 rounded-xl text-lg hover:bg-red-50"
            >
              View Offers
            </Link>
          </div>
        </div>

        <img
          src="/food-hero.png"
          alt="Food Delivery"
          className="w-full max-w-md rounded-2xl shadow-lg"
        />
      </section>

      <section id="menu" className="px-6 py-16 bg-white">
        <h3 className="text-3xl font-bold mb-6">Popular Dishes</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Burger", img: "/burger.jpg" },
            { name: "Pizza", img: "/pizza.jpg" },
            { name: "Biryani", img: "/biryani.jpg" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-48 object-cover rounded-lg"
              />
              <h4 className="text-xl font-semibold mt-3">{item.name}</h4>
              <p className="text-gray-600 mt-1">Delicious and freshly prepared.</p>
              <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-6 py-10 bg-gray-900 text-gray-300 mt-20 text-center">
        <p>© 2025 FoodXpress. All rights reserved.</p>
      </footer>
    </div>
  );
}

