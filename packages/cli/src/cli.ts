import { defineCommand } from 'citty'
import { CLI_DESCRIPTION, CLI_NAME, CLI_VERSION } from './constants'

const cli = defineCommand({
  meta: {
    name: CLI_NAME,
    version: CLI_VERSION,
    description: CLI_DESCRIPTION,
  },

  subCommands: {
    /**
     * 初始化项目
     */
    init: () => import('./commands/init').then((r) => r.default),

    /**
     * 添加项目组件、文档、示例、测试等
     */
    add: () => import('./commands/add').then((r) => r.default),

    /**
     * 更新项目组件、文档、示例、测试等
     */
    update: () => import('./commands/update').then((r) => r.default),

    /**
     * 管理注册表
     */
    registry: () => import('./commands/registry').then((r) => r.default),
  },
})

export { cli }
