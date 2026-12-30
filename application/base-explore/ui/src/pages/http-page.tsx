import { useEffect, useHTTPClient, useRef, useState } from "mfront"

const sampleUrl = new URL("../sample.json?no-inline", import.meta.url).href

interface Sample {
    message: string
    items: string[]
}

export default function HTTPPage() {
    const http = useHTTPClient()
    const pending = useRef<AbortController | null>(null)
    const [showLoader, setShowLoader] = useState(true)
    const [busy, setBusy] = useState(false)
    const [output, setOutput] = useState("")

    useEffect(() => {
        return () => pending.current?.abort()
    }, [])

    async function loadSample(callback: boolean) {
        const controller = new AbortController()
        pending.current = controller
        setBusy(true)
        setOutput("Loading…")
        const options = {
            isAbsoluteUrl: true,
            params: { page: 1 },
            signal: controller.signal,
            showLoader: showLoader,
        }

        try {
            if (callback) {
                await http.get<Sample>(sampleUrl, {
                    ...options,
                    onSuccess: body => setOutput(body?.message ?? "Empty response"),
                    onError: error => setOutput(error.message),
                    onCancel: () => setOutput("Cancelled"),
                })
            } else {
                const response = await http.get<Sample>(sampleUrl, options)
                if (response.isCancelled) {
                    setOutput("Cancelled")
                } else if (response.isSuccess) {
                    setOutput(JSON.stringify(response.body, null, 2) ?? "Empty response")
                } else {
                    setOutput(response.message ?? "Request failed")
                }
            }
        } finally {
            pending.current = null
            setBusy(false)
        }
    }

    return (
        <>
            <h1>HTTP requests</h1>
            <p>Both requests read the same bundled JSON file. The callback shows the message, and the async example shows the full response body.</p>
            <label><input type="checkbox" checked={showLoader} onChange={event => setShowLoader(event.target.checked)} /> Show loading indicator</label>
            <p>
                <button disabled={busy} onClick={() => loadSample(false)}>GET with await</button>
                <button disabled={busy} onClick={() => loadSample(true)}>GET with callbacks</button>
                <button disabled={!busy} onClick={() => pending.current?.abort()}>Cancel request</button>
            </p>
            <pre role="status">{output}</pre>
        </>
    )
}
