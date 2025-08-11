'use client';

import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

function createEmotionCache() {
    const isBrowser = typeof document !== 'undefined';
    return createCache({
        key: 'mui',
        prepend: true,
        container: isBrowser ? document.querySelector('head') : undefined,
    });
}

const theme = createTheme();

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
    const cache = React.useMemo(() => createEmotionCache(), []);
    return (
        <CacheProvider value={cache}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </CacheProvider>
    );
}
