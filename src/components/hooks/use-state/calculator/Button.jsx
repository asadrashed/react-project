export default function Button({values}) {
    let classNameValue = values.class
    let classNameValue2 = values.class2
  return (
    <button
     className={`${values.style[classNameValue]} ${values.style[classNameValue2]}`}
     value={values.value}
     id={values.style.idName}
     onClick={values.functionName}
     >{values.value}</button>
  )
}
