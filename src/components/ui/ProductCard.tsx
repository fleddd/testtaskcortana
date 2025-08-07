'use client';

import { Card, Text, Badge, Group } from '@mantine/core';

interface ProductCardProps {
    name: string;
    price: number;
    description: string;
}

export function ProductCard({ name, price, description }: ProductCardProps) {
    return (
        <Card
            withBorder
            radius="md"
            className="max-w-xs transition-all duration-200 hover:shadow-md hover:-translate-y-1 p-6"
        >
            <Group justify="space-between" align="flex-start" mb="sm">
                <Text fz="xl" fw={600} className="line-clamp-2">
                    {name}
                </Text>
                <Badge variant="light" color="blue" size="lg">
                    ${price.toFixed(2)}
                </Badge>
            </Group>

            <Text fz="sm" c="dimmed" className="mt-2 line-clamp-3">
                {description}
            </Text>
        </Card>
    );
}