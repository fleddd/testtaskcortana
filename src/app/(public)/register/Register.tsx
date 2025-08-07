"use client";

import { useFormAuth } from '@/hooks/useFormAuth';
import { authService } from '@/services/auth.service';
import { AuthForm, } from '@/types';
import { Container, Input, PasswordInput, Button } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAt } from '@tabler/icons-react';
import { useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { SubmitHandler } from 'react-hook-form';
export function Register() {
    const t = useTranslations('AuthPage');
    const router = useRouter()
    const { register, handleSubmit, formState: { errors }, reset } = useFormAuth()

    const { mutate, isPending } = useMutation({
        mutationFn: (data: AuthForm) => authService.register({
            email: data.email,
            password: data.password,
            name: data.name!,
        }),
        onSuccess: () => {
            notifications.show({
                title: t('registerSuccessTitle'),
                message: t('registerSuccessMessage'),
            })
            reset();
            router.push('/login')
        },
        onError: (error: Error) => {
            notifications.show({
                title: "ERROR.",
                message: error.message,
                color: 'red',
            });
        }
    }
    )

    const onSubmit: SubmitHandler<AuthForm> = (data: AuthForm) => {
        mutate(data)
    };
    return <form onSubmit={handleSubmit(onSubmit)} >
        <Container className="min-h-dvh flex flex-col items-center justify-center ">
            <h2 className="text-center mt-4 font-semibold text-lg">
                {t('title')}
            </h2>
            <p className="text-center mt-2">
                {t('registerDescription')}
            </p>
            <div className="flex flex-col gap-4 mt-4 justify-center min-w-xs">
                <Input.Wrapper error={errors.name && t(errors.name?.message as string)}>
                    <Input {...register('name')} placeholder={t('namePlaceholder')} error={errors.name && t(errors.name?.message as string)} />
                </Input.Wrapper>
                <Input.Wrapper error={errors.email && t(errors.email?.message as string)}>
                    <Input {...register('email')} type="email" placeholder={t('emailPlaceholder')} leftSection={<IconAt size={16} />} error={errors.email && t(errors.email?.message as string)} />
                </Input.Wrapper>
                <PasswordInput {...register('password')} placeholder={t('passwordPlaceholder')} error={errors.password && t(errors.password?.message as string)} />
                <Button loading={isPending} type="submit" className="mt-4 w-full" color="blue">
                    {t('registerButton')}
                </Button>
            </div>
        </Container>
    </form>
}
