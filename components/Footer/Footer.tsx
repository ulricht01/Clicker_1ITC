export default function Footer(
    {autor}: {autor : string}
){
    return (
        <div className="flex flex-col w-1/1 items-center py-10">
            <hr className="w-9/10 text-gray-200 shadow-md my-3" />
            <p className="font-bold">Made by: <span className="text-green-300">{autor}</span></p>
        </div>
    )
}