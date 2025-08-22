import { combineReducers, createStore } from "@reduxjs/toolkit";
import { counterReducer } from "./counterReducer";

const rootReducer = combineReducers({
    counter: counterReducer
})

export type AppStateType = ReturnType<typeof rootReducer>

export const store = createStore(rootReducer)

type AppStoreType = typeof store

export const incCounterAC = () => ({ type: 'INC-COUNTER' } as const)
export const resetCounterAC = () => ({ type: 'RESET-COUNTER' } as const)
export const setSettingsAC = (max: number, start: number) =>
    ({ type: 'SET-SETTINGS', payload: { max, start } } as const)
export const setCountAC = (value: number) =>
    ({ type: 'SET-COUNT', payload: { value } } as const)
export const setInputErrorAC = (hasError: boolean) =>
    ({ type: 'SET-INPUT-ERROR', payload: { hasError } } as const)
export const toggleSettingsAC = () => ({ type: 'TOGGLE-SETTINGS' } as const)

export type CounterActionsType =
    | ReturnType<typeof incCounterAC>
    | ReturnType<typeof resetCounterAC>
    | ReturnType<typeof setSettingsAC>
    | ReturnType<typeof setCountAC>
    | ReturnType<typeof setInputErrorAC>
    | ReturnType<typeof toggleSettingsAC>