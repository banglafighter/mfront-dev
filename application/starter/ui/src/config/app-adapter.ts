import { MAdapter, type UINode } from "mfront"

export default class AppAdapter extends MAdapter {
    override setCentralUI(): UINode {
        return null
    }

    override setSuspense(): UINode {
        return null
    }

    override setUIAdapter() {
        return {}
    }
}
