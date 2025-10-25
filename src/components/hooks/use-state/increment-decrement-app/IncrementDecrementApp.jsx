import { useState } from "react"
import style from './style.module.css'
function IncrementDecrementApp(){
    const [number, newNumber] = useState(0)
    function increment(){
        newNumber(number+1)
    }
    function decrement(){
        newNumber(number-1)
    }
    function fivePlus(){
        newNumber(number+5)
    }
    return(
        <>
            <h1 style={{textAlign:"center"}}>Increment Decrement Number App</h1>
            <h3 className={style.h3}>{number}</h3>
            <button className={style.button} onClick={increment}>+</button>
            <button className={style.button} onClick={decrement}>-</button>
            <button className={style.button} onClick={fivePlus}>+ 5</button>
        </>
    )
}
export default IncrementDecrementApp