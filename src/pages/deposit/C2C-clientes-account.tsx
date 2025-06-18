import * as React from 'react';
import BackHeader from '../../components/Layout/Header/Back-header';
export default function C2CClientAccount (){
    return (
        <div  className="flex w-screen flex-col items-center">
            <BackHeader title={''} />
            <br /> <br /> <br />  <br />
            <div className="flex w-[90%] items-center justify-center bg-white p-[10px] rounded-[10px] ">
                <h2 className="text-gray-500 text-[20px] text-center">
                    Seu perfil ainda não foi elegivel para ser um caixa! <br />
                </h2>
            </div>

        </div>
    );
}