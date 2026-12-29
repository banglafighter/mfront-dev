import { MRoute } from "mfront"
import WelcomePage from "../features/landing/welcome-page"

export default class AppRoute extends MRoute {
    override registerRoute(route: MRoute) {
        route.addPublicRoute({
            url: "/",
            component: WelcomePage,
            title: "Welcome",
        })
    }
}
