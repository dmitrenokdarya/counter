import { useState } from "react"

type ButtonPropsType = {
    contentButton: string
    onClickHandler?: () => void   
    isDisabled?: boolean
}

export const Button = ({contentButton, onClickHandler, isDisabled}: ButtonPropsType) => {
    return (
        <button className={isDisabled ? 'button-disabled' : 'button'} onClick={onClickHandler} disabled={isDisabled}
            >{contentButton}</button>
    )
}