import { Router } from "express";
import { UserRoutes } from "../modules/users/routes";

const router = Router();

const routerProvider = [
  {
    path: "/users",
    route: UserRoutes,
  },
  //   {
  //     path: "/students",
  //     route: StudentRouter,
  //   },
];

routerProvider.forEach((route) => router.use(route.path, route.route));

export default router;
