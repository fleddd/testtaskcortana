'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { PAGES } from '@/config/pages-url.config';
import { cookies } from 'next/headers';

export async function createProductAction(formData: FormData) {
    try {
        const rawData = {
            name: formData.get('name')?.toString() || '',
            price: parseFloat(formData.get('price')?.toString() || '0'),
            description: formData.get('description')?.toString(),
        };

        const response = await fetch(`${process.env.BASE_URL}/api/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Cookie: cookies().toString(),
            },

            body: JSON.stringify(rawData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create product');
        }

        revalidatePath(PAGES.PRODUCTS);

    } catch (error) {
        console.error('Failed to create product:', error);
    }
}