import { createRouter, createWebHashHistory } from "vue-router"
import CheckWalletView from "./views/CheckWalletView.vue"
import MyReportsView from "./views/MyReportsView.vue"
import ReviewQueueView from "./views/ReviewQueueView.vue"

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: CheckWalletView },
    { path: "/reports", component: MyReportsView },
    { path: "/review", component: ReviewQueueView },
  ],
})

export default router
