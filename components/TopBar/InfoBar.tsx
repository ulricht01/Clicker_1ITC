export default function InfoBar(
    {
        uroven,
        maxUroven, 
        cas, 
        hrac,
        score
    } : 
    {
        uroven : number,
        maxUroven: number,
        cas : number,
        hrac : string,
        score: number
    }
){
    return (
        <div className="flex justify-evenly w-9/10 border-1 p-5 border-gray-200 rounded-xl shadow-md">
            <p className="flex items-center "> <img src="/trophy.svg" alt="ikonka" className="w-10 h-10 bg-purple-100 rounded-full" /> Úroveň {uroven}/{maxUroven}</p>
            <div className="bg-neutral-200 w-[1px]"></div>
            <p className="flex items-center "> <img src="/clock.svg" alt="ikonka" className="w-10 h-10 bg-blue-100 rounded-full"  /> {cas} sekund</p>
            <div className="bg-neutral-200 w-[1px]"></div>
            <p className="flex items-center "> <img src="/person.svg" alt="ikonka" className="w-10 h-10 bg-green-100 rounded-full"  /> Hráč: {hrac}</p>
            <div className="bg-neutral-200 w-[1px]"></div>
            <p className="flex items-center ">Skóre: {score}</p>
        </div>
    )
}
