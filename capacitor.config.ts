const appUrl = (process.env.MINDBLOOM_APP_URL || '').trim();
if (appUrl && new URL(appUrl).protocol !== 'https:') {
  throw new Error('MINDBLOOM_APP_URL must use HTTPS');
}

/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: 'com.mindbloom.campuscare',
  appName: 'MindBloom',
  webDir: 'android-web',
  ...(appUrl ? { server: { url: appUrl, cleartext: false } } : {})
};

module.exports = config;
