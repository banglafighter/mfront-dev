import { defineConfig } from "mfront-config"

export default defineConfig({
    name: "starter",
    platforms: {
        web: { port: 1204, buildDir: "dist" },
    },
})
