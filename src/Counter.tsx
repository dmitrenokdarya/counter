import { Button } from "./Button";

type CountPropsType = {
    className: string
    count: number
    startNumber: number
    maxNumber: number
    incCounter: () => void
    resetCounter: () => void
    settingOn: () => void
}

export function Counter({ className, count, incCounter, resetCounter, startNumber, maxNumber, settingOn }: CountPropsType) {
    return (
        <div>
            <div className={className}>
                {count}
            </div>
            <div className='buttons'>
                <Button contentButton='inc' onClickHandler={incCounter} isDisabled={count === maxNumber} />
                <Button contentButton='reset' onClickHandler={resetCounter} isDisabled={count === startNumber} />
                <Button contentButton='set' onClickHandler={settingOn} />
            </div>
        </div>
    )
}