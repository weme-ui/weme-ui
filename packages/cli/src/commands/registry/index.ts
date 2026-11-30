import { defineCommand } from 'citty'

/**
 * 管理 Weme UI 注册表
 */
export default defineCommand({
  meta: {
    name: 'registry',
    description: 'Manage Weme UI registry',
  },

  subCommands: {
    /**
     * 同步注册表项目
     */
    sync: () => import('./sync/index').then((r) => r.default),
  },
})
