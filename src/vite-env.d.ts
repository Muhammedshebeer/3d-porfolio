/// <reference types="vite/client" />

declare module "gsap-trial/SplitText" {
  export class SplitText {
    chars: HTMLElement[];
    lines: HTMLElement[];
    words: HTMLElement[];
    constructor(target: any, vars?: any);
    revert(): void;
  }
}

declare module "gsap-trial/ScrollSmoother" {
  export class ScrollSmoother {
    static create(vars: any): ScrollSmoother;
    scrollTop(value?: number): number;
    paused(value?: boolean): boolean | void;
    scrollTo(target: any, smooth?: boolean, position?: string): void;
    static get(): ScrollSmoother;
    static refresh(value?: boolean): void;
  }
}
