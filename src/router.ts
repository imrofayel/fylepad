import { createWebHistory, createWebHashHistory } from "vue-router";
import { experimental_createRouter } from "vue-router/experimental";
import { resolver, handleHotUpdate } from "vue-router/auto-resolver";

const IS_TAURI = "__TAURI_INTERNALS__" in window;

export const router = experimental_createRouter({
  history: IS_TAURI ? createWebHashHistory() : createWebHistory(),
  resolver,
});

if (import.meta.hot) handleHotUpdate(router);

declare module "vue-router" {
  interface TypesConfig {
    Router: typeof router;
  }
}
