import { useRoute } from "mfront"
import { ExplorePath } from "../explore-path"

export default function NavigationPage() {
    const route = useRoute<{ feature: string }>()
    return (
        <>
            <h1>Navigation</h1>
            <p>{route.url}</p>
            <pre>{JSON.stringify({ handle: route.handle, params: route.urlParams, query: route.queryParams, hash: route.location.hash }, null, 2)}</pre>
            <button onClick={() => route.setQueryParams({ page: 2 }, false)}>Add page parameter</button>
            <button onClick={() => route.setQueryParams({ page: null })}>Remove page parameter</button>
            <button onClick={() => route.navigate(ExplorePath.student(1))}>Open student 1</button>
            <p>
                <button onClick={() => route.back()}>Back</button>
                <button onClick={() => route.forward()}>Forward</button>
                <button onClick={() => route.reload()}>Reload</button>
                <button onClick={() => route.external("https://mfront.banglafighter.org/", true)}>Open MFront docs ↗</button>
            </p>
        </>
    )
}
