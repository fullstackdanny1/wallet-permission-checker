import { createRouter, createWebHashHistory } from "vue-router"
import CheckWalletView from "./views/CheckWalletView.vue"
import MyReportsView from "./views/MyReportsView.vue"
import ReviewQueueView from "./views/ReviewQueueView.vue"
import SignInView from "./views/SignInView.vue"
import { canOpen } from "./session.js"

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", component: CheckWalletView },
    { path: "/reports", component: MyReportsView, meta: { role: "member" } },
    { path: "/review", component: ReviewQueueView, meta: { role: "admin" } },
    { path: "/sign-in", component: SignInView },
  ],
})

// A screen for a role sends anyone without it to the sign-in page, which
// brings them back afterwards. This only hides screens: with no server,
// it protects nothing.
router.beforeEach((to) => {
  if (!canOpen(to.meta.role)) {
    return { path: "/sign-in", query: { next: to.path } }
  }
})

export default router
