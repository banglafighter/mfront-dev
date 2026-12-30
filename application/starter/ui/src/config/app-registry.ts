import type { MRegistry, MRegistryOptions } from "mfront"
import AppAdapter from "./app-adapter"
import AppConfig from "./app-config"
import AppRoute from "./app-route"

export default class AppRegistry implements MRegistry {
    config = new AppConfig()
    adapter = new AppAdapter()
    route: AppRoute

    constructor(options?: MRegistryOptions) {
        this.route = new AppRoute(options)
    }
}
