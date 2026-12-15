import { getTheme } from './TenantResolver';

const themeModule = getTheme();
const { lightTheme, darkTheme } = themeModule;

export { lightTheme, darkTheme };