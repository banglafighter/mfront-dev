import { useRoute } from "mfront"
import { ExplorePath } from "../explore-path"
import { useStudents } from "../students"

const pageSize = 3

export default function StudentListPage() {
    const route = useRoute()
    const students = useStudents(state => state.students)
    const search = route.queryParams.search ?? ""
    const filtered = students.filter(student => student.name.toLowerCase().includes(search.trim().toLowerCase()))
    const last = Math.max(1, Math.ceil(filtered.length / pageSize))
    const page = Math.min(last, Math.max(1, Math.floor(Number(route.queryParams.page)) || 1))
    const start = (page - 1) * pageSize

    return (
        <>
            <h1>Students</h1>
            <label>Search <input type="search" value={search} onChange={event => route.setQueryParams({ search: event.target.value || null, page: null })} /></label>
            <table>
                <thead><tr><th>ID</th><th>Name</th><th>Action</th></tr></thead>
                <tbody>
                    {filtered.slice(start, start + pageSize).map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td><button onClick={() => route.navigate(ExplorePath.student(student.id) + route.location.search)}>Details</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {!filtered.length && <p>No students found.</p>}
            <button disabled={page === 1} onClick={() => route.setQueryParams({ page: page - 1 })}>Previous</button>
            <span> Page {page} of {last} </span>
            <button disabled={page === last} onClick={() => route.setQueryParams({ page: page + 1 })}>Next</button>
            <button onClick={() => useStudents.get().reset()}>Reset sample records</button>
        </>
    )
}
