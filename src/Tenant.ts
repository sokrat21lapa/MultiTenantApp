import { getTenant } from './TenantResolver';

const tenantModule = getTenant();
const tenant = tenantModule.default;

export default tenant;