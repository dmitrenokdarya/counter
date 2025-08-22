import { CounterActionsType } from "./store"

const initialState = {
    value: 0,
    maxValue: 5,
    startValue: 0,
    hasInputError: false,
    hideSettings: true
}

type initialStateType = typeof initialState

export const counterReducer = (state: initialStateType = initialState, action: CounterActionsType): initialStateType => {
    switch (action.type) {
        case 'INC-COUNTER': {
            const newValue = state.value + 1
            return { ...state, value: newValue }
        }
        case 'RESET-COUNTER': {
            return { ...state, value: state.startValue }
        }
        case 'SET-SETTINGS': {
            return {
                ...state,
                maxValue: action.payload.max,
                startValue: action.payload.start,
                value: action.payload.start,
                hasInputError: false
            }
        }
        case 'SET-COUNT': {
            return { ...state, value: action.payload.value }
        }
        case 'SET-INPUT-ERROR': {
            return { ...state, hasInputError: action.payload.hasError }
        }
        case 'TOGGLE-SETTINGS': {
            return { ...state, hideSettings: !state.hideSettings }
        }
        default:
            return state
    }
}