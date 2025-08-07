import { Title } from '@mantine/core';
import { CreateForm } from './CreateForm';
import { getTranslations } from 'next-intl/server';

export default async function CreateProductPage() {
    const t = await getTranslations("CreateProductPage");
    return (
        <div className="max-w-md mx-auto p-6">
            <Title order={2} mb="xl">{t("title")}</Title>
            <CreateForm />
        </div>
    );
}