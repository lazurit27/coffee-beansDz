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
import { useForm } from "react-hook-form";
import { createCoffeeSchema, type CreateCoffeeSchema } from "../schema/coffee.schema";
import coffeeApi from "../services/coffee.services";
import { useState } from "react";

export function AddCoffeeForm() {
  const router = useRouter();
const [isOpen, setIsOpen] = useState(false);

  // create form using zod and react-hook-form
  const { register, handleSubmit, formState: { errors } } = useForm<CreateCoffeeSchema>({
    resolver: zodResolver(createCoffeeSchema),
    defaultValues: {
      name: "",
      description: "",
    }
  });

  const handleCreateCoffee = async (data: CreateCoffeeSchema) => {
    try {
      const created = await coffeeApi.createCoffee(data);
      if (!created) return;
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger render={<Button variant="default">Add Coffee</Button>} />
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(handleCreateCoffee)}>
          <DialogHeader>
            <DialogTitle>Add Coffee</DialogTitle>
            <DialogDescription>Add a new coffee to the database</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor={`name`}>Name</Label>
              <Input {...register("name")} id={`name`} required />
            </Field>
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
            <Field>
              <Label htmlFor={`base_price`}>Price</Label>
              <Input {...register("base_price", { valueAsNumber: true })} id={`base_price`} type="number" step="0.01" required />
            </Field>
            {errors.base_price && <p className="text-red-500">{errors.base_price.message}</p>}
            <Field>
              <Label htmlFor={`description`}>Description</Label>
              <Input {...register("description")} id={`description`} />
            </Field>
            {errors.description && <p className="text-red-500">{errors.description.message}</p>}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button">Cancel</Button>} />
            <Button type="submit" variant="default">Add Coffee</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
