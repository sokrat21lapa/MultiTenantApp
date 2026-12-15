# Multi-Tenant React Native Expo App

## Project Overview
This is a multi-tenant React Native Expo application where each tenant has separate branding, themes, and styles. Tenants are resolved statically at build time using a map-based approach in `TenantResolver.ts`. The active tenant is set in `tenant-id.json`.

## Key Conventions
- Import tenant resources directly from `TenantResolver` using the getter functions (`getTenant()`, `getTheme()`, etc.).
- Extract values at component level, don't store references across re-renders.
- Update `TenantResolver.ts` whenever adding new tenant-level assets.

## Build and Run
- `npm start` - Start Expo dev server
- `npm run android` - Android preview
- `npm run ios` - iOS preview
- `npm run web` - Web preview

## Adding a New Tenant

### Automated Validation
Before each build, run: `npm run validate` to check if all tenant folders are registered in TenantResolver.ts

### Step-by-Step

1. **Create tenant folder structure**:
   ```bash
   mkdir -p tenants/mytenant
   ```

2. **Copy template files** from an existing tenant:
   ```bash
   cp tenants/TenantB/{Tenant.ts,Theme.ts,Styles.ts} tenants/mytenant/
   ```

3. **Customize tenant files** with your branding:
   - [tenants/mytenant/Tenant.ts](tenants/mytenant/Tenant.ts): primaryColor, brandName, appVersion
   - [tenants/mytenant/Theme.ts](tenants/mytenant/Theme.ts): light/dark colors
   - [tenants/mytenant/Styles.ts](tenants/mytenant/Styles.ts): StyleSheets

4. **Create env file**:
   ```bash
   cat > tenants/mytenant/.env.mytenant.development << EOF
   TENANT_ID=mytenant
   DISPLAY_NAME=MyTenant
   BUNDLE_ID=com.mytenant.development
   DISPLAY_VERSION_NUMBER=1.0.0
   EOF
   ```

5. **Update [src/TenantResolver.ts](src/TenantResolver.ts)** - Add static imports and register in maps:
   ```typescript
   import * as mytenantTenant from '../tenants/mytenant/Tenant';
   import * as mytenantTheme from '../tenants/mytenant/Theme';
   import * as mytenantStyles from '../tenants/mytenant/Styles';
   
   const tenantMaps = {
     TenantA: TenantATenant,
     TenantB: TenantBTenant,
     mytenant: mytenantTenant,
   };
   // ... add to themeMaps and stylesMaps too
   ```

6. **Validate your changes**:
   ```bash
   npm run validate
   ```
   ✅ If successful: "All tenants properly registered!"
   ❌ If failed: Shows exactly what's missing

7. **Activate the tenant**:
   ```json
   // tenant-id.json
   { "TENANT_ID": "mytenant" }
   ```

8. **Build**:
   ```bash
   npm start
   ```

## Troubleshooting Tenant Registration

If `npm run validate` fails:

**Error: "folder exists but NOT in TenantResolver.ts"**
- You created the tenant folder but didn't add imports/maps
- Follow the error message instructions to add the missing 4 imports

**Error: "registered but folder NOT found"**
- You have stale entries in TenantResolver for a deleted tenant
- Remove those imports and map entries

**App won't load correct tenant**
- Check [tenant-id.json](tenant-id.json) has the right TENANT_ID
- Run `npm run validate` to ensure it's registered
- Restart the app with `npm start`

## Consolidation Pattern
Each tenant's `Tenant.ts` contains only three core properties:
- `primaryColor` - Main brand color (used for UI backgrounds, accents)
- `brandName` - Tenant name (used in UI text, LoadingScreen derives initials)
- `appVersion` - Version number

Components intelligently derive UI variations from these core properties:
- **LoadingScreen**: Uses `brandName` to determine style (one hard-coded brand gets a code theme, all others = circle with initials)
- **Navigation**: Uses `primaryColor` for tab colors and theme
- No separate config objects for individual features

This keeps `Tenant.ts` minimal and single-sourced, avoiding duplication across feature-specific config files.

## Common Pitfalls
- No runtime tenant switching; requires editing `tenant-id.json` and app restart.
- Bundle size grows with tenant count, though tree-shaking helps.
- **Missing TenantResolver updates** → Use `npm run validate` before every build to catch this automatically