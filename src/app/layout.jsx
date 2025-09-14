'use client';

import { ThemeProvider } from '../components/ThemeProvider';
import '../styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>WorkStream - Smart Project & Team Management Platform</title>
        <meta name="description" content="Smart project and team management platform designed for modern teams" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}