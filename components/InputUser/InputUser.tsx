import { useState } from "react"

export default function InputUser({
    user, 
    onChangeUser,
    handleClick
    }
    :
    {
        user : string,
        onChangeUser : React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>,
        handleClick : React.MouseEventHandler<HTMLButtonElement>
    }){

    return(
        <div className="flex justify-center items-center h-screen w-screen w-1/2 bg-white/75 z-3 absolute">
            <div className="flex flex-col justify-center items-center gap-3 rounded-xl w-1/2 h-1/3 bg-gray-100 border-1 border-gray-300 p-5 shadow-md">
                <p className="text-2xl font-black">Zadej jméno hráče:</p>
                <input 
                    className="p-3 border-1 border-gray-300 bg-white rounded-md" 
                    type="text" 
                    placeholder="Hráč...."
                    value={user}
                    onChange={onChangeUser}
                />
                <button 
                    className="bg-green-300 py-2 px-5 rounded-xl font-bold hover:cursor-pointer"
                    onClick={handleClick}
                >Potvrdit!</button>
            </div>
        </div>
    )
}