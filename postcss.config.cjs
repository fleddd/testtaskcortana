module.exports = {
    plugins: {
        'postcss-preset-mantine': {},
        'postcss-simple-vars': {
            variables: {
                'mantine-breakpoint-xs': '36em',
                'mantine-breakpoint-sm': '48em',
                'mantine-breakpoint-md': '62em',
                'mantine-breakpoint-lg': '75em',
                'mantine-breakpoint-xl': '88em',
                'mantine-breakpoint-2xl': '112em',
                'mantine-breakpoint-3xl': '128em',
                'mantine-breakpoint-4xl': '144em',
                'mantine-breakpoint-5xl': '160em',
            },
        },
    },
};