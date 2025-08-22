import { Button } from "./Button"

type SettingsPropsType = {
    onClickHandler: () => void
    className: string
    onChange: () => void
    onSetClick: () => void 
}

export const Settings = ({ className, onChange, onSetClick }: SettingsPropsType) => {
    return (
        <div>
            <div className="text-input-form">
                <span className="settings-text">max value:</span>
                <input type="number" className={className} id='maxValueInputId' onChange={onChange} />
            </div>
            <div className="text-input-form">
                <span className="settings-text">start value:</span>
                <input type="number" className={className} id='startValueInputId' onChange={onChange} />
            </div>
            <div style={{ display: 'flex', gap: '7px' }}>
                <Button contentButton='set' onClickHandler={onSetClick} />
            </div>
        </div>
    )
}