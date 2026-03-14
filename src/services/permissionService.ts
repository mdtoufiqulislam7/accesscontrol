import * as PermissionModel from '../models/permissionModel';

export const assignPermission = async (targetUserId: number, permissionId: number, adminId: number, adminRole: string) => {
    
    
    if (adminRole !== 'admin') {
        const adminPermissions = await PermissionModel.getUserPermissions(adminId);
        const allPerms = await PermissionModel.getAllPermissions();
        const targetPermName = allPerms.find(p => p.id === permissionId)?.name;

        if (!targetPermName || !adminPermissions.includes(targetPermName)) {
            throw new Error('Grant Ceiling: You cannot grant a permission you do not possess.');
        }
    }

    return await PermissionModel.grantPermissionToUser(targetUserId, permissionId, adminId);
};