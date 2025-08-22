import { useEffect, useState } from 'react';
import './App.css'
import { Counter } from './Counter';
import { Settings } from './Settings';

type MaxStartValuePropsType = {
  max: number
  start: number
}

type classNameOfInputPropsType = 'number-input-area' | 'error-number-input-area'
type classNameOfCountPropsType = 'number' | 'number-in-setting' | 'number-error'

export function App() {

  const [hideSettings, setHideSettings] = useState(true)

  const [MaxStartValue, setMaxStartValue] = useState<MaxStartValuePropsType>({ max: 5, start: 0 })
  const startNumber = MaxStartValue.start
  const maxNumber = MaxStartValue.max

  const [count, setCount] = useState<any>(startNumber)

  const [classNameOfInput, setClassNameOfInput] = useState<classNameOfInputPropsType>('number-input-area')
  const [classNameOfCount, setClassNameOfCount] = useState<classNameOfCountPropsType>('number')


  useEffect(() => {
    const cV = localStorage.getItem('countValue')
    const stV = localStorage.getItem('startValue')
    const maxV = localStorage.getItem('maxValue')
    if (stV && maxV && cV) {
      const countValueToNumber = JSON.parse(cV)
      const startValueToNumber = JSON.parse(stV)
      const maxValueToNumber = JSON.parse(maxV)
      setMaxStartValue({ ...MaxStartValue, max: maxValueToNumber, start: startValueToNumber })
      setCount(countValueToNumber)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('countValue', JSON.stringify(count))
  }, [count])


  const onChangeInput = () => {
    setClassNameOfInput('number-input-area')
    setClassNameOfCount('number-in-setting')
  }


  const toSetMaxStartValue = () => {
    const maxValueInput = document.getElementById('maxValueInputId') as HTMLInputElement
    const startValueInput = document.getElementById('startValueInputId') as HTMLInputElement

    const maxValue = +maxValueInput.value
    const startValue = +startValueInput.value

    if (maxValue > startValue && startValue >= 0 && maxValue >= 0) {
      localStorage.setItem('maxValue', JSON.stringify(maxValue))
      localStorage.setItem('startValue', JSON.stringify(startValue))

      const stV = localStorage.getItem('startValue')
      const maxV = localStorage.getItem('maxValue')
      if (stV && maxV) {
        const startValueToNumber = JSON.parse(stV)
        const maxValueToNumber = JSON.parse(maxV)
        setMaxStartValue({ ...MaxStartValue, max: maxValueToNumber, start: startValueToNumber })
        setCount(startValueToNumber)
        settingOn()
        setClassNameOfCount('number')
      }

    } else {
      setClassNameOfInput('error-number-input-area')
    }
  }


  const incCounter = () => {
    const newCount = count !== maxNumber ? count + 1 : count
    setCount(newCount)
    newCount === maxNumber ? setClassNameOfCount('number-error') : setClassNameOfCount('number')
  }


  const resetCounter = () => {
    setCount(startNumber)
  }

  const settingOn = () => {
    setHideSettings(!hideSettings)
  }


  if (hideSettings){
    return (
      <div className='app'>
        <Counter
        className={classNameOfCount}
        count={count}
        incCounter={incCounter}
        resetCounter={resetCounter}
        startNumber={startNumber}
        maxNumber={maxNumber}
        settingOn={settingOn}
      />
      </div>
    )
  } else {
    return <div className='app'><Settings onClickHandler={toSetMaxStartValue} className={classNameOfInput} onChange={onChangeInput} /></div>
  }
}
