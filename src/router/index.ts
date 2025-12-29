import path from "path";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("../view/Home.vue"),
  },
  {
    path: "/profile",
    name: "user",
    component: () => import("../view/User.vue"),
  },
  {
    path: "/History",
    name: "History",
    component: () => import("../view/History.vue"),
  },
  {
    path: "/scan",
    name: "Scan",
    component: () => import("../view/Scan.vue"),
  },
  {
    path: "/saved",
    name: "Saved",
    component: () => import("../view/Saved.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
