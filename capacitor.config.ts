import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.margrens.mcrhlogbook',
  appName: 'MCRH Logbook',
  webDir: 'www',
  server: {
    url: 'https://mcrh.pythonanywhere.com',
    cleartext: false,
    allowNavigation: [
      'mcrh.pythonanywhere.com'
    ]
  },
  android: {
    allowMixedContent: false
  }
};

export default config;
