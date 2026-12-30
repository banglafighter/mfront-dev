import { PageSlot, useAppContext, useRoute } from "mfront"
import { ExplorePath } from "../explore-path"
import "./explore.css"

const links = [
    { path: ExplorePath.home, label: "Overview" },
    { path: ExplorePath.students, label: "Students" },
    { path: ExplorePath.navigation, label: "Navigation" },
    { path: ExplorePath.http, label: "HTTP" },
    { path: ExplorePath.settings, label: "Preferences" },
]

export function ExploreLayout() {
    const route = useRoute()
    const loading = useAppContext(state => state.loadingCount > 0)

    return (
        <div className="base-explore">
            <header>
                <strong>MFront / Base Explore</strong>
                {loading && <span role="status">Loading…</span>}
            </header>
            <nav aria-label="Examples">
                {links.map(link => (
                    <button key={link.path} aria-current={route.location.pathname === link.path ? "page" : undefined} onClick={() => route.navigate(link.path)}>
                        {link.label}
                    </button>
                ))}
            </nav>
            <main><PageSlot /></main>
        </div>
    )
}

export function FocusLayout() {
    const route = useRoute<{ feature: string }>()
    return (
        <div className="base-explore explore-focus">
            <header>
                <strong>{route.handle?.feature}</strong>
                <button onClick={() => route.navigate(ExplorePath.home)}>Overview</button>
            </header>
            <main><PageSlot /></main>
        </div>
    )
}
