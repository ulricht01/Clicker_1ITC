export default function Upgrade(
    {
        nazev, 
        popis, 
        cena,
        handleClick,
    }
    :
    {
        nazev : string, 
        popis : string, 
        cena : number,
        handleClick : (cena: number, nazev: string) => void
    }){
        return(
            <div onClick={()=> handleClick(cena, nazev)} className="flex flex-col bg-green-300 py-3 w-1/4 border-1 border-gray-300 rounded-xl shadow-md hover:cursor-pointer">
                <p className="text-2xl text-yellow-700 font-bold px-2">{nazev}</p>
                <p className="text-md px-2 text-white bg-gray-600 mx-1 rounded-md">{popis}</p>
                <p className="text-2xl self-end px-2 font-black">{cena} $</p>
            </div>
        )
    }