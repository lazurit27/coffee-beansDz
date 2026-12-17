import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import Loading from "@/app/loading";
import MenuPage from "@/components/pages/menu/menu";
import coffeeApi from "@/entities/coffee/services/coffee.services";

export const metadata = {
  title: 'Coffee Shop | Menu',
  description: 'Menu Page',
};

async function CoffeeList({ params }: { params: Promise<{ locale: string }> }) {
  await connection(); 
  const { locale } = await params;
  const coffee = await coffeeApi.getAllCoffee();

  return (
    <div className="grid grid-cols-1 gap-4 p-10 md:grid-cols-2 lg:grid-cols-3">
      {coffee.map((item) => (
        <Link key={item.id} href={`/${locale}/menu/${item.id}`} className="border-2 border-white p-4">
          <h2 className="font-playfair text-2xl text-white">{item.name}</h2>
          <p className="text-white">${item.base_price.toFixed(2)}</p>
        </Link>
      ))}
    </div>
  );
}

export default function Menu({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <div className="min-h-screen pt-36">
      <h1 className="text-center font-playfair text-4xl text-white">Our menu</h1>
      <Suspense fallback={<Loading />}>
        <CoffeeList params={params} />
      </Suspense>
      <MenuPage />
    </div>
  );
}
