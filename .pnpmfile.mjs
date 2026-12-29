import { catalog } from "./mfront-dependency/mfront-config/catalog.mjs"

export const hooks = {
    updateConfig(config) {
        const catalogs = config.catalogs ?? {}
        return {
            ...config,
            catalogs: {
                ...catalogs,
                default: { ...catalog, ...catalogs.default },
            },
        }
    },
}
