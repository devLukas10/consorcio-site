import * as React from 'react';
import { BiChevronLeft } from 'react-icons/bi';

export default function BackHeader ({title}) {
    return (
        <div className="flex items-center justify-between w-full fixed top-[0px] h-[50px] shadow-md bg-blue-500">
            <button className="flex items-center text-white p-[10px]"
                onClick={()=> window.history.back() }
            >
                <BiChevronLeft size={20} />
                Retornar
            </button>
            <h2 className="text-white m-[10px]">{title}</h2>
            <button className="m-[10px]" />
        </div> 
    );
}