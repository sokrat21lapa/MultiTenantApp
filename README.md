<div align="center">

# 📱 Multi-Tenant App

**One React Native codebase, many branded apps.**

![Expo](https://img.shields.io/badge/Expo-SDK_54-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.81-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

[Features](#-features) •
[Getting started](#-getting-started) •
[How it works](#-how-it-works) •
[Add a tenant](#-add-a-tenant)

</div>

---

A starter project for building white-label mobile apps with Expo. Each brand, or *tenant*, gets its own name, colors, styles, version and bundle ID, while all tenants share the same screens and navigation. Change one line to choose which branded app you run.

Two example tenants are included, along with a small demo app: a loading screen and Home and Account tabs.

## ✨ Features

- 🎨 **Branding per tenant:** name, colors, styles and version
- 📦 **Separate app identity:** each tenant has its own app name and bundle ID
- 🔀 **One-line switching:** set the active tenant in `tenant-id.json`
- 🌗 **Light and dark themes:** defined per tenant, with a toggle on the Home screen
- ✅ **Setup check:** catches unregistered tenants before the app starts

## 🚀 Getting started

You need [Node.js](https://nodejs.org) 20.19 or later, and either [Expo Go](https://expo.dev/go) or an Android/iOS emulator.

```bash
git clone https://github.com/sokrat21lapa/MultiTenantApp.git
cd MultiTenantApp
npm install
npm start
```

| Command | Description |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Open on Android |
| `npm run ios` | Open on iOS (the simulator requires macOS) |
| `npm run validate` | Check that every tenant is registered |

### Switch tenants

Edit `tenant-id.json` and restart the dev server:

```json
{
  "TENANT_ID": "TenantA"
}
```

> [!NOTE]
> The tenant is chosen at build time. It can't be changed while the app is running.

## 🧩 How it works

```mermaid
flowchart LR
    ID[tenant-id.json] --> Config[tenant-config.js]
    ID --> Resolver[TenantResolver.ts]
    Config --> Expo["app.config.js<br/>app name, bundle ID, version"]
    Resolver --> UI["Screens<br/>branding, theme, styles"]
```

Screens get the active tenant's branding through `getTenant()`, `getTheme()` and `getStyles()`. Tenants are imported statically so that Metro can resolve them at build time, which means every registered tenant is included in the bundle.

<details>
<summary><b>📁 Project structure</b></summary>

```text
├── App.tsx                  Navigation and startup
├── app.config.js            Expo config for the active tenant
├── tenant-config.js         Reads the active tenant's .env file
├── tenant-id.json           Selects the active tenant
├── scripts/
│   └── validate-tenants.js  Checks tenant registration
├── src/
│   ├── TenantResolver.ts    Maps tenant IDs to their files
│   ├── components/          Shared components
│   └── screens/             Shared screens
└── tenants/
    ├── TenantA/
    └── TenantB/
```

</details>

## ➕ Add a tenant

1. Copy `tenants/TenantA` to `tenants/MyTenant`.
2. Rename its env file to `.env.MyTenant.development`.
3. Update the branding in these files:

   | File | Contents |
   |---|---|
   | `Tenant.ts` | Primary color, brand name, app version |
   | `Theme.ts` | Light and dark colors |
   | `Styles.ts` | Screen styles |
   | `.env.MyTenant.development` | Tenant ID, app name, bundle ID, version, primary color |

4. Import the three `.ts` files in `src/TenantResolver.ts` and add the tenant to `tenantMaps`, `themeMaps` and `stylesMaps`.
5. Run `npm run validate`.
6. Set `TENANT_ID` to `MyTenant` in `tenant-id.json` and start the app.

> [!IMPORTANT]
> Use exactly the same tenant ID for the folder, the env file and the `TenantResolver.ts` keys. Tenant env files are committed to Git, so don't put secrets in them.
