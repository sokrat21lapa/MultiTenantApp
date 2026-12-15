const path = require('path');
const fs = require('fs');

// Read tenant ID from tenant-id.json (single source of truth)
const tenantIdData = JSON.parse(fs.readFileSync(path.join(__dirname, 'tenant-id.json'), 'utf8'));
const TENANT_ID = tenantIdData.TENANT_ID;

// Load the tenant's .env file
const envPath = path.join(__dirname, `tenants/${TENANT_ID}/.env.${TENANT_ID}.development`);
const envFile = fs.readFileSync(envPath, 'utf8');

// Parse the .env file
const config = {};
envFile.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const [key, ...valueParts] = trimmed.split('=');
    if (key && valueParts.length > 0) {
      const value = valueParts.join('=').replace(/^["']|["']$/g, '');
      config[key] = value;
    }
  }
});

module.exports = config;