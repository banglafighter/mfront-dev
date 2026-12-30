import { MRoute, type UIPlatform } from "mfront"
import { BaseExploreModule } from "base-explore"
import WelcomePage from "../features/landing/welcome-page"

export default class AppRoute extends MRoute {
    override registerRoute(route: MRoute, platform: UIPlatform): void {
        route.addPublicRoute({
            url: "/",
            component: WelcomePage,
            title: "Welcome",
        })
        route.registerModule(BaseExploreModule)
    }
}
