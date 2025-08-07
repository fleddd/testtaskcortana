import { Product } from "@/types";
import { cookies } from "next/headers";

export class ProductsService {
    private async fetchWithAuth(url: string, options: RequestInit = {}) {
        const defaultHeaders = {
            'Content-Type': 'application/json',
            Cookie: (await cookies()).toString(),
        };

        const response = await fetch(`${process.env.BASE_URL}${url}`, {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Request failed');
        }

        return response;
    }

    async getAllProducts(): Promise<Product[]> {
        try {
            const response = await this.fetchWithAuth('/api/products', {
                next: { revalidate: 60 }
            });
            return await response.json();
        } catch (error) {
            console.error("Failed to fetch products:", error);
            throw error;
        }
    }
}

export const productsService = new ProductsService();

