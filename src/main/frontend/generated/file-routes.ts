import { createRoute as createRoute_1 } from "@vaadin/hilla-file-router/runtime.js";
import type { AgnosticRoute as AgnosticRoute_1, RouteModule as RouteModule_1 } from "@vaadin/hilla-file-router/types.js";
import { lazy as lazy_1 } from "react";
import * as Page_1 from "../views/@index.js";
const routes: readonly AgnosticRoute_1[] = [
    createRoute_1("", Page_1.default, (Page_1 as RouteModule_1).config),
    createRoute_1("about", lazy_1(() => import("../views/about.js")), { "route": "about", "flowLayout": false, "title": "About" }),
    createRoute_1("employees", lazy_1(() => import("../views/employees.js")), { "route": "employees", "flowLayout": false, "title": "Employees" })
];
export default routes;
