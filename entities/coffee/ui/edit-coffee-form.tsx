"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { editCoffeeSchema, type EditCoffeeSchema } from "../schema/coffee.schema";
import coffeeApi from "../services/coffee.services";
import { Coffee } from "../types/coffee.types";  

export function EditCoffeeForm({ coffeeId }: { coffeeId: string }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [coffee, setCoffee] = useState<Coffee | null>(null);


  // create form using zod and react-hook-form
  const { register, handleSubmit, reset, formState: { errors } } = useForm<EditCoffeeSchema>({
    resolver: zodResolver(editCoffeeSchema),
    defaultValues: {
      name: "",
      description: "",
    }
  });

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    const fetchCoffee = async () => {
      const fetchedCoffee = await coffeeApi.getCoffeeById(coffeeId);
      if (!fetchedCoffee || cancelled) return;
      setCoffee(fetchedCoffee);
      reset({ name: fetchedCoffee.name, base_price: fetchedCoffee.base_price, description: fetchedCoffee.description ?? "" });
    };
    fetchCoffee();

    return () => {
      cancelled = true;
    };
  }, [isOpen, coffeeId, reset]);

  const handleUpdateCoffee = async (data: EditCoffeeSchema) => {
    try {
      const updated = await coffeeApi.updateCoffee(coffeeId, data);
      if (!updated) return;
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      console.error(error);
    }
    
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger render={<Button variant="default" className="flex-1">Edit</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleUpdateCoffee)}>
          <DialogHeader>
            <DialogTitle>Edit Coffee</DialogTitle>
            <DialogDescription>Update this coffee</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor={`name-${coffeeId}`}>Name</Label>
              <Input {...register("name")} id={`name-${coffeeId}`} required />
            </Field>
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
            <Field>
              <Label htmlFor={`base_price-${coffeeId}`}>Price</Label>
              <Input {...register("base_price", { valueAsNumber: true })} id={`base_price-${coffeeId}`} type="number" step="0.01" required />
            </Field>
            {errors.base_price && <p className="text-red-500">{errors.base_price.message}</p>}
            <Field>
              <Label htmlFor={`description-${coffeeId}`}>Description</Label>
              <Input {...register("description")} id={`description-${coffeeId}`} />
            </Field>
            {errors.description && <p className="text-red-500">{errors.description.message}</p>}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="default" disabled={!coffee}>Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
