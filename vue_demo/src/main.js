

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

// Create the Vue application, register route handling, and mount it in the page.
createApp(App).use(router).mount("#app");
