import { useEffect } from 'react';
import './App.css'
import { Counter } from './Counter';
import { Settings } from './Settings';
import { useSelector, useDispatch } from 'react-redux';
import { AppStateType, setSettingsAC, toggleSettingsAC, incCounterAC, resetCounterAC, setInputErrorAC } from './bll/store';

export function App() {
  const { value, maxValue, startValue, hasInputError, hideSettings } = useSelector((state: AppStateType) => state.counter)
  const dispatch = useDispatch()

  const incCounter = () => {
    dispatch(incCounterAC())
  }

  const resetCounter = () => {
    dispatch(resetCounterAC())
  }

  const toggleSettings = () => {
    dispatch(toggleSettingsAC())
  }

  const toSetMaxStartValue = () => {
    const maxValueInput = document.getElementById('maxValueInputId') as HTMLInputElement
    const startValueInput = document.getElementById('startValueInputId') as HTMLInputElement

    const max = +maxValueInput.value
    const start = +startValueInput.value

    if (max > start && start >= 0 && max >= 0) {
      dispatch(setSettingsAC(max, start))
      localStorage.setItem('maxValue', JSON.stringify(max))
      localStorage.setItem('startValue', JSON.stringify(start))
      localStorage.setItem('countValue', JSON.stringify(start))
      toggleSettings()
    } else {
      dispatch(setInputErrorAC(true))
    }
  }

  const onChangeInput = () => {
    dispatch(setInputErrorAC(false))
  }

  useEffect(() => {
    const cV = localStorage.getItem('countValue')
    const stV = localStorage.getItem('startValue')
    const maxV = localStorage.getItem('maxValue')

    if (stV && maxV && cV) {
      const startValue = JSON.parse(stV)
      const maxValue = JSON.parse(maxV)
      dispatch(setSettingsAC(maxValue, startValue))
    }
  }, [dispatch])

  const classNameOfCount = value === maxValue ? 'number-error' : 'number'
  const classNameOfInput = hasInputError ? 'error-number-input-area' : 'number-input-area'

  if (hideSettings) {
    return (
      <div className='app'>
        <Counter
          className={classNameOfCount}
          count={value}
          incCounter={incCounter}
          resetCounter={resetCounter}
          startNumber={startValue}
          maxNumber={maxValue}
          settingOn={toggleSettings}
        />
      </div>
    )
  } else {
    return (
      <div className='app'>
        <Settings
          onClickHandler={toSetMaxStartValue}
          className={classNameOfInput}
          onChange={onChangeInput}
          onSetClick={toSetMaxStartValue}
        />
      </div>
    )
  }
}