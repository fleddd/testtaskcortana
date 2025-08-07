'use client';

import { Menu, Button } from '@mantine/core';
import { useTranslations, useLocale } from 'next-intl';
import Cookies from 'js-cookie';
import { useTransition } from 'react';

export function LanguageSwitcher() {
    const t = useTranslations('DashboardLayout');
    const currentLocale = useLocale();
    const [, startTransition] = useTransition();

    const switchLanguage = (locale: 'en' | 'ua') => {
        Cookies.set('locale', locale);

        startTransition(() => {
            window.location.reload();
        });
    };

    return (
        <Menu shadow="md">
            <Menu.Target>
                <Button variant="outline">{t('languageSwitcher')}</Button>
            </Menu.Target>

            <Menu.Dropdown>
                <Menu.Label>{t('languageSwitcherTitle')}</Menu.Label>
                <Menu.Item
                    onClick={() => switchLanguage('en')}
                    disabled={currentLocale === 'en'}
                >
                    {t('english')}
                </Menu.Item>
                <Menu.Item
                    onClick={() => switchLanguage('ua')}
                    disabled={currentLocale === 'ua'}
                >
                    {t('ukrainian')}
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    );
}
