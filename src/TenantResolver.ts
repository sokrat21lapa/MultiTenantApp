import tenantIdData from '../tenant-id.json';

// Static imports - Metro can analyze these at build time
const TENANT_ID = tenantIdData.TENANT_ID;

/**
 * IMPORTANT: When adding a new tenant:
 * 1. Create folder: /tenants/{newTenantId}/
 * 2. Add these 3 import statements below (copy-paste pattern from existing tenants)
 * 3. Add the tenant to each of the 3 maps: tenantMaps, themeMaps, stylesMaps
 * 4. Run: npm run validate (to check your work)
 * 5. Update tenant-id.json to activate it
 * 
 * If a tenant folder exists but isn't registered, npm run validate will fail
 * and show you exactly what to add.
 */

import * as TenantATenant from '../tenants/TenantA/Tenant';
import * as TenantBTenant from '../tenants/TenantB/Tenant';

import * as TenantATheme from '../tenants/TenantA/Theme';
import * as TenantBTheme from '../tenants/TenantB/Theme';

import * as TenantAStyles from '../tenants/TenantA/Styles';
import * as TenantBStyles from '../tenants/TenantB/Styles';

// Maps for each tenant
const tenantMaps = {
  TenantA: TenantATenant,
  TenantB: TenantBTenant,
};

const themeMaps = {
  TenantA: TenantATheme,
  TenantB: TenantBTheme,
};

const stylesMaps = {
  TenantA: TenantAStyles,
  TenantB: TenantBStyles,
};

export const getTenant = () => tenantMaps[TENANT_ID as keyof typeof tenantMaps];
export const getTheme = () => themeMaps[TENANT_ID as keyof typeof themeMaps];
export const getStyles = () => stylesMaps[TENANT_ID as keyof typeof stylesMaps];
