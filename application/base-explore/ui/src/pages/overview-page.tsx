import { _t, useI18n, useRoute } from "mfront"
import { ExplorePath } from "../explore-path"

export default function OverviewPage() {
    useI18n()
    const route = useRoute()
    return (
        <>
            <h1>{_t("exploreGreeting")}</h1>
            <p>Search the sample records, open a student in a different layout and edit the name. Return to the list to check the filter and page.</p>
            <button onClick={() => route.navigate(ExplorePath.students)}>Browse students</button>
            <p>Use Navigation to inspect the current route, HTTP to try requests and Preferences to change the language.</p>
        </>
    )
}
