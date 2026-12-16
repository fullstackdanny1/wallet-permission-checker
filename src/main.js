import { createApp } from "vue"
import App from "./App.vue"
import router from "./router.js"
import "bootstrap-icons/font/bootstrap-icons.css"
import "./style.css"

createApp(App).use(router).mount("#app")
