'use client'

import type { JSX } from "react"
import { Provider } from "react-redux"
import { store } from "./store"

type ReduxProviderProps = {
    children: JSX.Element
}

export default function ReduxProvider(props: ReduxProviderProps) {
    return (
        <Provider store={store}>
            {props.children}
        </Provider>
    )
}