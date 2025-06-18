import * as React from 'react';
import { BiChevronLeft } from 'react-icons/bi';
import BackHeader from '../components/Layout/Header/Back-header';

const PerfilCampagne = () => {
    return (
        <>
            <BackHeader title={''} />
            {/******  */}
            <br /> <br />
            <div className="flex w-full items-center justify-center">
                <div className="w-[95%] bg-white rounded-[20px] p-[10px] mt-[20px] flex flex-col">
                    <h1 className="mb-[15px] text-[15px]" >Perfil de Companhia</h1>
                    {/******  */}
                    <span className="text-[13px] text-gray-600 " >
                        Nosso sistema é um Bot****
                    </span>
                </div>
            </div>
        </>
    );
}

export default PerfilCampagne;