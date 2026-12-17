import { Suspense } from "react";
import { connection } from "next/server";
import Loading from "@/app/loading";
import { notFound } from "next/navigation";
import coffeeApi from "@/entities/coffee/services/coffee.services";

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const coffee = await coffeeApi.getCoffeeById(id);
  return { title: `Coffee Shop | ${coffee?.name ?? "Not found"}` };
}

export default function CoffeePage({ params }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <CoffeeInfo params={params} />
    </Suspense>
  );
}

async function CoffeeInfo({ params }: Props) {
  await connection();
  const { id } = await params;
  const coffee = await coffeeApi.getCoffeeById(id);
  if (!coffee) notFound();

  return (
    <div className="mx-auto min-h-screen max-w-2xl pt-36 text-white">
      <h1 className="font-playfair text-4xl">{coffee.name}</h1>
      <p className="mt-4">{coffee.description}</p>
      <p className="mt-4 font-playfair text-2xl">${coffee.base_price.toFixed(2)}</p>
    </div>
  );
}
