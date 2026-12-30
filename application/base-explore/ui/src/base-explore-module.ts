import { loadPage, loadTranslation, MModule, type MRoute, type UIPlatform } from "mfront"
import { ExplorePath } from "./explore-path"
import { ExploreLayout, FocusLayout } from "./layouts/explore-layout"

const overview = loadPage(() => import("./pages/overview-page"))
const students = loadPage(() => import("./pages/student-list-page"))
const details = loadPage(() => import("./pages/student-details-page"))
const navigation = loadPage(() => import("./pages/navigation-page"))
const settings = loadPage(() => import("./pages/settings-page"))
const http = loadPage(() => import("./pages/http-page"))

export class BaseExploreModule extends MModule {
    override registerTranslation(): void {
        loadTranslation("en", { exploreGreeting: "Welcome to Base Explore" })
        loadTranslation("bn", { exploreGreeting: "বেস এক্সপ্লোরে স্বাগতম" })
    }

    override registerRoute(route: MRoute, platform: UIPlatform): void {
        const main = "base-explore"
        const focus = "base-explore-focus"
        route.setLayout(main, ExploreLayout)
        route.setLayout(focus, FocusLayout)

        route.addRoute(main, { url: ExplorePath.home, component: overview, title: "Base Explore" })
        route.addRoute(main, { url: ExplorePath.students, component: students, title: "Students" })
        route.addRoute(focus, { url: ExplorePath.details, component: details, title: "Student details", handle: { feature: "Students" } })
        route.addRoute(main, { url: ExplorePath.navigation, component: navigation, title: "Navigation", handle: { feature: "Navigation" } })
        route.addRoute(main, { url: ExplorePath.settings, component: settings, title: "Preferences" })
        route.addRoute(main, { url: ExplorePath.http, component: http, title: "HTTP requests" })
    }
}
