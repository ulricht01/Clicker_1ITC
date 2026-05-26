export default function Tlacitko(
    {
    handleClick
    } :
    {
        handleClick : React.MouseEventHandler<HTMLButtonElement>
    }
){
    return (
        <div className="">
            <button 
                onClick={handleClick}
                style={{backgroundColor: "#7552ff"}} 
                className="px-20 py-4 text-white rounded-md text-2xl font-black shadow-md hover:cursor-pointer">Klikni na mě!</button>
        </div>
    )
}
