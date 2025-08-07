export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
}

export interface CreateProductRequest extends Partial<Omit<Product, 'id'>> { }