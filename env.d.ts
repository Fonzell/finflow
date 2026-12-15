/// <reference types="vite/client" />

declare module 'frappe-charts' {
  export class Chart {
    constructor(parent: string | HTMLElement, options: Record<string, unknown>)
    destroy(): void
  }
}
