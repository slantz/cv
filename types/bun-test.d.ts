declare module "bun:test" {
  export const describe: (name: string, fn: () => void) => void;
  export const test: (name: string, fn: () => void) => void;
  export const expect: typeof import("expect");
  export const beforeAll: (fn: () => void | Promise<void>) => void;
  export const mock: { module: (name: string, factory: () => object) => void };
}
