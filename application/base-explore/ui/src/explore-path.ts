export class ExplorePath {
    static readonly home = "/explore"
    static readonly students = "/explore/students"
    static readonly details = "/explore/students/:id"
    static readonly http = "/explore/http"
    static readonly settings = "/explore/settings"
    static readonly navigation = "/explore/navigation"

    static student(id: number) {
        return this.students + "/" + id
    }
}
