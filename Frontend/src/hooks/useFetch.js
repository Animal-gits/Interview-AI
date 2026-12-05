import { useCallback, useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"

// Runs an async loader on mount (and whenever `deps` change) and tracks loading/error state
export function useFetch(loader, deps = []) {
    const [state, setState] = useState({ data: null, loading: true, error: null })
    const [reloadKey, setReloadKey] = useState(0)

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const load = useCallback(loader, deps)

    useEffect(() => {
        let ignore = false
        setState((prev) => ({ ...prev, loading: true, error: null }))

        load()
            .then((data) => !ignore && setState({ data, loading: false, error: null }))
            .catch((error) => !ignore && setState({ data: null, loading: false, error: getErrorMessage(error) }))

        return () => {
            ignore = true
        }
    }, [load, reloadKey])

    const reload = useCallback(() => setReloadKey((key) => key + 1), [])

    return { ...state, reload }
}
