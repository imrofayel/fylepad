import "./assets/css/main.css";
import {
  RouterLink,
  RouterView,
  ScrollRestoration,
  SCROLL_RESTORATION_CAPTURE_DEFAULT,
  SCROLL_RESTORATION_RESTORE_DEFAULT,
} from "vue-router/experimental";
import { router } from "./router";
import { createApp } from "vue";
import App from "./App.vue";
import ui from "@nuxt/ui/vue-plugin";
import { addCollection } from "@iconify/vue";
import aiSvg from "./assets/icons/hume-ai.svg?raw";
import { registerIcons } from "@lib/register-icons.js";
import { patchFetchForTauri } from "@lib/tauri-fetch.js";
import "@lib/xfce-icons";

patchFetchForTauri();

addCollection({
  prefix: "icons",
  icons: {
    ai: {
      body: aiSvg,
      width: 1200,
      height: 1200,
    },
    square: {
      body: '<path fill="currentColor" d="M3 3v18h18V3"/>',
      width: 25,
      height: 25,
    },
  },
});

const app = createApp(App);
app.component("RouterLink", RouterLink);
app.component("RouterView", RouterView);
app.use(ScrollRestoration, {
  router,
  capture: SCROLL_RESTORATION_CAPTURE_DEFAULT,
  restore: SCROLL_RESTORATION_RESTORE_DEFAULT,
});
app.use(router);
app.use(ui);

registerIcons();

app.mount("#app");
