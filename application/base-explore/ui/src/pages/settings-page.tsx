import { _t, activeLanguage, changeLanguage, useAppContext, useBrowserStorage, useI18n, useState } from "mfront"

const noteKey = "base-explore.note"

export default function SettingsPage() {
    useI18n()
    const local = useBrowserStorage("local")
    const session = useBrowserStorage("session")
    const title = useAppContext(state => state.config.defaultTitle)
    const [note, setNote] = useState(() => session.get<string>(noteKey) ?? local.get<string>(noteKey) ?? "")
    const [message, setMessage] = useState("")

    return (
        <>
            <h1>{_t("exploreGreeting")}</h1>
            <p>Language: {activeLanguage()} · Default app title: {title ?? "Use HTML title"}</p>
            <button onClick={() => changeLanguage("en")}>English</button>
            <button onClick={() => changeLanguage("bn")}>বাংলা</button>
            <h2>Browser storage</h2>
            <p>Reload to read your note. A tab note takes priority over a local note.</p>
            <label>Sample note <input value={note} onChange={event => setNote(event.target.value)} /></label>
            <p>
                <button onClick={() => setMessage(local.set(noteKey, note) ? "Saved locally" : "Storage unavailable")}>Save locally</button>
                <button onClick={() => setMessage(session.set(noteKey, note) ? "Saved in this tab" : "Storage unavailable")}>Save in tab</button>
                <button onClick={() => {
                    local.remove(noteKey)
                    session.remove(noteKey)
                    setNote("")
                    setMessage("Sample notes cleared")
                }}>Clear sample notes</button>
            </p>
            <p role="status">{message}</p>
        </>
    )
}
