import { StringUtil, useEffect, useRoute } from "mfront"
import { ExplorePath } from "../explore-path"
import { useStudents } from "../students"

export default function StudentDetailsPage() {
    const route = useRoute()
    const student = useStudents(state => state.students.find(item => item.id === Number(route.urlParams.id)))
    const { setPageTitle } = route
    useEffect(() => {
        setPageTitle(student?.name)
    }, [student, setPageTitle, route.location.key])

    function returnToList() {
        return route.replace(ExplorePath.students + route.location.search)
    }

    if (!student) {
        return <><h1>Student not found</h1><button onClick={returnToList}>Students</button></>
    }

    return (
        <>
            <h1>{student.name}</h1>
            <p>Record {student.id}. Edits stay in memory until you reset the list or reload.</p>
            <form key={student.id} onSubmit={event => {
                event.preventDefault()
                const name = String(new FormData(event.currentTarget).get("name") ?? "").trim()
                if (!StringUtil.isBlank(name)) {
                    useStudents.get().rename(student.id, name)
                    returnToList()
                }
            }}>
                <label>Name <input name="name" defaultValue={student.name} required pattern=".*\S.*" /></label>
                <button type="submit">Save</button>
                <button type="button" onClick={returnToList}>Cancel</button>
            </form>
        </>
    )
}
