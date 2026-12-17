'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Coffee } from "../types/coffee.types";
import coffeeApi from "../services/coffee.services";
import { EditCoffeeForm } from "./edit-coffee-form";

export default function CoffeeCard({ coffee }: { coffee: Coffee }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (id: string) => {
    setDeleting(true);
    const deleted = await coffeeApi.deleteCoffee(id);
    if (!deleted) {
      setDeleting(false);
      return;
    }
    router.refresh();
  }
  return (
    <article key={coffee.id} className="flex flex-col gap-3 border-2 border-white p-4">
      <h2 className="font-playfair text-2xl text-white">{coffee.name}</h2>
      <p className="line-clamp-4 text-sm text-white">{coffee.description}</p>
      <p className="font-playfair text-lg text-white">${coffee.base_price.toFixed(2)}</p>
      <div className="mt-auto flex gap-2">
        <EditCoffeeForm coffeeId={coffee.id} />
        <Button variant="outline" type="button" className="flex-1" disabled={deleting} onClick={() => handleDelete(coffee.id)}>Delete</Button>
      </div>
    </article>
  );
}