import * as React from 'react';
import { BiHomeAlt, BiUser } from 'react-icons/bi';
import { Link } from 'react-router-dom';

const AppNavigationBar = () => {
    return (
        <div className="flex items-center justify-between fixed bottom-[0] bg-white w-full h-[50px] shadow-md ">
            <Link to="#" className="flex flex-col items-center justify-center m-[10px] " >
                <BiHomeAlt size={15} color='#646464' />
                <span className="text-[13px] text-gray-500 " >Lar</span>
            </Link>
            <Link to="#" className="flex flex-col items-center justify-center m-[10px] " >
                <BiHomeAlt size={15} color='#646464' />
                <span className="text-[13px] text-gray-500 " >Tarefa</span>
            </Link>
            <Link to="#" className="flex flex-col items-center justify-center m-[10px] " >
                <BiHomeAlt size={15} color='#646464' />
                <span className="text-[13px] text-gray-500 " >Robô</span>
            </Link>
            <Link to="#" className="flex text-gray-500 flex-col items-center justify-center m-[10px] " >
                <BiUser size={15} />
                <span className="text-[13px] text-gray-500 " >Perfil</span>
            </Link>
        </div>
    );
}

export default AppNavigationBar;