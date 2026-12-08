import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appName: 'Financas Claudia',
  appId: 'com.claudia.financas',
  webDir: 'public',
  server: {
    url: 'https://caderneta-claudia-iota.vercel.app',
    appStartPath: '/dashboard',
  },
};

export default config;