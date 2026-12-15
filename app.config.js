const tenantConfig = require('./tenant-config.js');

const createSlug = (value) =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const backgroundColor = tenantConfig.PRIMARY_COLOR || '#ffffff';
const slug = createSlug(tenantConfig.DISPLAY_NAME || 'multi-tenant-app');

module.exports = {
  expo: {
    name: tenantConfig.DISPLAY_NAME,
    slug,
    version: tenantConfig.DISPLAY_VERSION_NUMBER,
    orientation: 'portrait',
    backgroundColor,
    newArchEnabled: true,
    ios: {
      bundleIdentifier: tenantConfig.BUNDLE_ID,
      supportsTablet: true,
    },
    android: {
      package: tenantConfig.BUNDLE_ID,
      adaptiveIcon: {
        backgroundColor,
      },
    },
  },
};