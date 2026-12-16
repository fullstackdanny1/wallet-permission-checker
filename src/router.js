import { createRouter, createWebHashHistory } from "vue-router"
import CheckWalletView from "./views/CheckWalletView.vue"

const router = createRouter({
  history: createWebHashHistory(),
  routes: [{ path: "/", component: CheckWalletView }],
})

export default router
