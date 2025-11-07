import { usePermissionStore } from '@/store/permission';

/**
 * 权限指令 v-permission
 * 
 * 使用方式：
 * 1. 单个权限：v-permission="'user:delete'"
 * 2. 多个权限（满足其一）：v-permission="['user:edit', 'user:create']"
 * 3. 多个权限（全部满足）：v-permission.all="['user:edit', 'user:delete']"
 * 
 * 功能：根据当前用户的权限来显示或隐藏元素
 */
export default {
  mounted(el, binding) {
    const permissionStore = usePermissionStore();
    const requiredPerms = binding.value;
    const requireAll = binding.modifiers.all; // 是否需要全部权限

    if (!requiredPerms) return;

    let hasPermission = false;

    if (Array.isArray(requiredPerms)) {
      // 数组权限
      if (requireAll) {
        // 需要全部权限
        hasPermission = requiredPerms.every(perm => 
          permissionStore.hasPermission(perm)
        );
      } else {
        // 满足其一即可
        hasPermission = requiredPerms.some(perm => 
          permissionStore.hasPermission(perm)
        );
      }
    } else {
      // 单个权限
      hasPermission = permissionStore.hasPermission(requiredPerms);
    }

    // 无权限时移除元素
    if (!hasPermission) {
      el.parentNode && el.parentNode.removeChild(el);
    }
  },
  
  updated(el, binding) {
    const permissionStore = usePermissionStore();
    const requiredPerms = binding.value;
    const requireAll = binding.modifiers.all;

    if (!requiredPerms) return;

    let hasPermission = false;

    if (Array.isArray(requiredPerms)) {
      if (requireAll) {
        hasPermission = requiredPerms.every(perm => 
          permissionStore.hasPermission(perm)
        );
      } else {
        hasPermission = requiredPerms.some(perm => 
          permissionStore.hasPermission(perm)
        );
      }
    } else {
      hasPermission = permissionStore.hasPermission(requiredPerms);
    }

    if (!hasPermission) {
      el.parentNode && el.parentNode.removeChild(el);
    }
  }
};
