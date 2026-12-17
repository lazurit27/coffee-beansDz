import { api } from "@/shared/api/api-instance";
import { Coffee } from "../types/coffee.types";

const coffeeApi = {
    // Fetch all coffee
    getAllCoffee: async () => {
        try {
            const response = await api.get<Coffee[]>('/coffee');
            return response.data;
        } catch (error) {
            console.error('Failed to fetch coffee', error);
            return [];
        }
    },

    // Fetch a single coffee
    getCoffeeById: async (id: string) => {
        try {
            const response = await api.get<Coffee>(`/coffee/${id}`);
            return response.data;
        } catch (error) {
            console.error('Failed to fetch coffee', error);
            return null;
        }
    },

    // Create a new coffee
    createCoffee: async (coffee: Omit<Coffee, "id">) => {
        try {
            const response = await api.post<Coffee>('/coffee', coffee);
            return response.data;
        } catch (error) {
            console.error('Failed to create coffee', error);
            return null;
        }
    },

    //Update a coffee
    updateCoffee: async (id: string, coffee: Omit<Coffee, "id">) => {
        try {
            const response = await api.patch<Coffee>(`/coffee/${id}`, coffee);
            return response.data;
        } catch (error) {
            console.error('Failed to update coffee', error);
            return null;
        }
    },

    //Delete a coffee
    deleteCoffee: async (id: string) => {
        try {
            const response = await api.delete<{ message: string }>(`/coffee/${id}`);
            return response.data;
        } catch (error) {
            console.error('Failed to delete coffee', error);
            return null;
        }
    }
}

export default coffeeApi;