export default function BotonSumar({onSumar}){
    function handleClick(){
        onSumar()

    }
    return (


        <>

        <button type="button" className="btn" onClick={() => handleClick()}> SUMAR 1 </button>
        
        
        
        </>
    )
}