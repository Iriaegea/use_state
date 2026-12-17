import { useState } from 'react'
import BotonSumar from './BotonSumar';

export default function App(){

  const [count, setCount] = useState(0)

  console.log("Renderizando o compoñente...");
  document.title = `Contador: ${count}`;
 

  function sumar(){
    var nuevoCount = count
    nuevoCount ++
    setCount(nuevoCount)

    console.log(count)
  }
  return(
  <>
  <BotonSumar onSumar = {sumar}></BotonSumar><q></q>
  </>
  ) 

}