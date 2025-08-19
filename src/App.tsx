import { useState } from 'react';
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

  const [MaxStartValue, setMaxStartValue] = useState<MaxStartValuePropsType>({ max: 5, start: 0 })
  const [classNameOfInput, setClassNameOfInput] = useState<classNameOfInputPropsType>('number-input-area')
  const [classNameOfCount, setClassNameOfCount] = useState<classNameOfCountPropsType>('number')

  const onChangeInput = () => {
    setClassNameOfInput('number-input-area')
    setClassNameOfCount('number-in-setting')
    setCount('enter values\nand press set')
  }

  const toSetMaxStartValue = () => {
    const maxValueInput = document.getElementById('maxValueInputId') as HTMLInputElement
    const startValueInput = document.getElementById('startValueInputId') as HTMLInputElement

    const maxValue = +maxValueInput.value
    const startValue = +startValueInput.value

    if (maxValue > startValue && startValue >= 0 && maxValue >= 0) {
      setMaxStartValue({ ...MaxStartValue, max: maxValue, start: startValue })
      setCount(startValue)
      setClassNameOfInput('number-input-area')
      setClassNameOfCount('number')
    } else {
      setClassNameOfInput('error-number-input-area')
      setCount('incorrect value!')
      setClassNameOfCount('number-error')
    }
  }

  const startNumber = MaxStartValue.start
  const maxNumber = MaxStartValue.max

  const [count, setCount] = useState<any>(startNumber)

  const incCounter = () => {
    const newCount = count !== maxNumber ? count + 1 : count
    setCount(newCount)
  }

  const resetCounter = () => {
    setCount(startNumber)
  }

  return (
    <div className='app'>
        <Counter
          className={classNameOfCount}
          count={count}
          incCounter={incCounter}
          resetCounter={resetCounter}
          startNumber={startNumber}
          maxNumber={maxNumber}
        />
        <Settings onClickHandler={toSetMaxStartValue} className={classNameOfInput} onChange={onChangeInput} />
    </div>
  )
}
