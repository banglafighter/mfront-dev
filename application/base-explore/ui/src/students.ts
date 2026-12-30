import { createStore } from "mfront"

interface Student {
    id: number
    name: string
}

interface StudentState {
    students: Student[]
    rename(id: number, name: string): void
    reset(): void
}

const sampleStudents = [
    { id: 1, name: "Maya Ali" },
    { id: 2, name: "Nora Khan" },
    { id: 3, name: "Amir Amin" },
    { id: 4, name: "Rina Das" },
    { id: 5, name: "Sami Ahmed" },
    { id: 6, name: "Nila Rai" },
]

export const useStudents = createStore<StudentState>(set => ({
    students: sampleStudents,
    rename(id, name) {
        set(state => ({
            students: state.students.map(student => student.id === id ? { id: id, name: name } : student),
        }))
    },
    reset() {
        set({ students: sampleStudents })
    },
}))
