import { ProductCard } from '@/components/ui/ProductCard';
import { PAGES } from '@/config/pages-url.config';
import { productsService } from '@/services/products.service'
import { Button } from '@mantine/core';
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Products',
    description: ''
}

export default async function Page() {
    const products = await productsService.getAllProducts();
    const t = await getTranslations("ProductsPage");

    return (
        <div className='p-4 space-y-5'>
            <div className='w-full'>
                <h1 className='text-center text-xl font-semibold'>{t("title")}</h1>
            </div>
            <div className='flex flex-wrap gap-5 justify-center'>
                {
                    !products || products.length === 0 &&
                    <div className='w-full flex justify-center items-center'>
                        <p>{t("noProducts")}</p>
                    </div>
                }

                {products?.map(product => {
                    return (
                        <ProductCard key={product.id} name={product.name} price={product.price} description={product.description} />
                    )
                })}
            </div>
            <div className='flex justify-center'>
                <Button component={Link} href={PAGES.CREATE_PRODUCT} variant="outline" className="w-full">
                    {t('createProduct')}
                </Button>
            </div>
        </div>
    )
}
