import { useState } from "react";
import Button from "./Button";
// import Style from './Calculator.module.css'
import Style from './Calculator.module.css'
export default function Calculator() {
    const buttonProperties = [
        {value : "+",functionName: calculation, style: Style, idName: "plus", class:"calculator__key", class2: "calculator__key--operator"},
        {value : "-",functionName: calculation, style: Style, idName: "mines", class:"calculator__key", class2: "calculator__key--operator"},
        {value : "*",functionName: calculation, style: Style, idName: "multiply", class:"calculator__key", class2: "calculator__key--operator"},
        {value : "/",functionName: calculation, style: Style, idName: "divide", class:"calculator__key", class2: "calculator__key--operator"},
        {value : "7",functionName: calculation, style: Style, idName: "seven", class:"calculator__key"},
        {value : "8",functionName: calculation, style: Style, idName: "eight", class:"calculator__key"},
        {value : "9",functionName: calculation, style: Style, idName: "nine", class:"calculator__key"},
        {value : "4",functionName: calculation, style: Style, idName: "four", class:"calculator__key"},
        {value : "5",functionName: calculation, style: Style, idName: "five", class:"calculator__key"},
        {value : "6",functionName: calculation, style: Style, idName: "six", class:"calculator__key"},
        {value : "1",functionName: calculation, style: Style, idName: "one", class:"calculator__key"},
        {value : "2",functionName: calculation, style: Style, idName: "two", class:"calculator__key"},
        {value : "3",functionName: calculation, style: Style, idName: "three", class:"calculator__key"},
        {value : "0",functionName: calculation, style: Style, idName: "zero", class:"calculator__key"},
        {value : ".",functionName: calculation, style: Style, idName: "dot", class:"calculator__key"},
        {value : "AC",functionName: reset, style: Style, idName: "reset", class:"calculator__key"},
        {value : "=",functionName: result, style: Style, idName: "equle", class:"calculator__key", class2:"calculator__key--enter"},
    ]
    const [num, setnum] = useState("")
    function calculation(event){
        let getValue = event.target.value
        const lastChar = num.slice(-1);
        const operator = ["+","-","*","/"]
        // Prevent two operators in a row
        if(operator.includes(getValue) && operator.includes(lastChar)){
            return
        }
        // Prevent starting with an operator (except "-")
        else if(num === "" && operator.includes(getValue) && getValue !== "-"){
            return
        }
        // Prevent multiple decimals in the same number
        else if (getValue === ".") {
            // Split current expression by operators and get the last number
            const parts = num.split(/[\+\-\*\/]/)
            const currentNumber = parts[parts.length - 1]
            if (currentNumber.includes(".")) {
                return;
            }
        }
        // Prevent unnecessary leading zeros
        else if (getValue === "0" && (num === "0" || /[\+\-\*\/]0$/.test(num))) {
            return;
        }
        if(num === "Error"){
            setnum(getValue)
            return
        }
        setnum((oldnum)=>oldnum+getValue)
    }
    function result(){
        if(num === "" || num === "Error"){
            setnum("Error")
            return
        }
        try {
        // Evaluate the expression safely
        // eslint-disable-next-line no-eval
        // const resultValue = eval(num).toFixed(2)
        const resultValue = eval(num)
        // alert(typeof(resultValue))
        setnum(resultValue.toString())
        } catch (error) {
        setnum("Error")
        }
    }
    function reset(){
        setnum("")
    }
  return (
        <>
            <h1 className={Style.h1}>Using A UseState Make Calculator</h1>
            <div className={Style.calculator}>
                {/* <div className="calculator__output">0</div> */}
                <div className={Style.calculator__output}>{num || 0}</div>
                <div className={Style.calculator__keys}>
                {buttonProperties.map((values, index)=>(
                    <Button 
                    calculation = {calculation}
                    values={values}
                    key={index}
                    />
                )) }
                </div>
            </div>
        </>
  )
}
