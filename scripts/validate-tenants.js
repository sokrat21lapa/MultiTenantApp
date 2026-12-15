#!/usr/bin/env node

/**
 * Validates that all tenants in /tenants/ are registered in TenantResolver.ts
 * Run: node scripts/validate-tenants.js
 */

const fs = require('fs');
const path = require('path');

const tenantsDir = path.join(__dirname, '../tenants');
const resolverFile = path.join(__dirname, '../src/TenantResolver.ts');

// Get all tenant folders
const tenantFolders = fs.readdirSync(tenantsDir).filter(file => {
  const stat = fs.statSync(path.join(tenantsDir, file));
  return stat.isDirectory();
});

// Read TenantResolver
const resolverContent = fs.readFileSync(resolverFile, 'utf8');

// Check for registered tenants in maps
const registeredTenants = [];
const mapMatches = resolverContent.match(/const \w+Maps = \{([^}]+)\}/);
if (mapMatches) {
  const mapContent = mapMatches[1];
  const tenantMatches = mapContent.match(/(\w+):/g);
  if (tenantMatches) {
    tenantMatches.forEach(match => {
      const tenantId = match.replace(':', '').trim();
      if (!registeredTenants.includes(tenantId)) {
        registeredTenants.push(tenantId);
      }
    });
  }
}

const missing = tenantFolders.filter(t => !registeredTenants.includes(t));
const orphaned = registeredTenants.filter(t => !tenantFolders.includes(t));

console.log('\n📋 Tenant Validation Report\n');
console.log(`Found folders: ${tenantFolders.join(', ')}`);
console.log(`Registered in TenantResolver: ${registeredTenants.join(', ')}\n`);

let hasErrors = false;

if (missing.length > 0) {
  console.log(`❌ MISSING REGISTRATIONS (${missing.length}):`);
  missing.forEach(tenant => {
    console.log(`   - ${tenant} (folder exists but NOT in TenantResolver.ts)`);
    console.log(`     Add to TenantResolver:\n`);
    console.log(`     1. import * as ${tenant}Tenant from '../tenants/${tenant}/Tenant';`);
    console.log(`     2. import * as ${tenant}Theme from '../tenants/${tenant}/Theme';`);
    console.log(`     3. import * as ${tenant}Styles from '../tenants/${tenant}/Styles';\n`);
    console.log(`     4. Add to each map:\n`);
    console.log(`        ${tenant}: ${tenant}Tenant/Theme/Styles,\n`);
  });
  hasErrors = true;
}

if (orphaned.length > 0) {
  console.log(`⚠️  ORPHANED REGISTRATIONS (${orphaned.length}):`);
  orphaned.forEach(tenant => {
    console.log(`   - ${tenant} (registered but folder NOT found in /tenants/)`);
  });
  hasErrors = true;
}

if (!hasErrors) {
  console.log('✅ All tenants properly registered!\n');
  process.exit(0);
} else {
  console.log('');
  process.exit(1);
}
