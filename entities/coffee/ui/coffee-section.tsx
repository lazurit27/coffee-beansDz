import { connection } from "next/server";
import coffeeApi from "../services/coffee.services";
import CoffeeCard from "./coffee-card";
import { AddCoffeeForm } from "./add-coffee-form";

export default async function CoffeeSection() {
  await connection();
  const coffee = await coffeeApi.getAllCoffee();

  return (
    <div >
      <div className="flex justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-playfair text-4xl text-white">Coffee</h1>
          <p className="mt-2 text-sm text-white/60">{coffee.length} drinks</p>
        </div>
        <AddCoffeeForm />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {coffee.map((item) => (
          <CoffeeCard key={item.id} coffee={item} />
        ))}
      </div>
    </div>
  );
}
