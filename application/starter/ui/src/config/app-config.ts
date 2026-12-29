import { env, ENV_KEY, type MConfig } from "mfront"

export default class AppConfig implements MConfig {
    apiBaseUrl = env.string(ENV_KEY.API_BASE_URL, "/")
    assetsBaseUrl = env.string(ENV_KEY.ASSETS_BASE_URL, "/")
}
