function copyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-command]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copyCommand
      if (!text) return
      const idle = button.dataset.labelIdle || '复制'
      const done = button.dataset.labelDone || '已复制'
      try {
        await navigator.clipboard.writeText(text)
        button.textContent = done
        window.setTimeout(() => {
          button.textContent = idle
        }, 1600)
      } catch {
        button.textContent = '复制失败'
        window.setTimeout(() => {
          button.textContent = idle
        }, 1600)
      }
    })
  })
}

function registryMenu() {
  const menus = document.querySelectorAll<HTMLDetailsElement>('.nav-dropdown')

  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Node)) return

    menus.forEach((menu) => {
      if (!menu.contains(target)) menu.open = false
    })
  })

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return

    menus.forEach((menu) => {
      if (!menu.open) return
      menu.open = false
      menu.querySelector('summary')?.focus()
    })
  })
}

copyButtons()
registryMenu()
