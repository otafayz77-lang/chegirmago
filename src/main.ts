// main.ts yoki main.js
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router"; // Routerni import qilamiz
const app = createApp(App);
app.use(router); // Routerni ulaymiz
app.mount("#app");
