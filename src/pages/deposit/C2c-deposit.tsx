import * as React from 'react';
import BackHeader from '../../components/Layout/Header/Back-header';
import { Link } from 'react-router-dom';
export default function C2CDeposit(){
    return (
        <div className="flex w-screen flex-col items-center ">
            <BackHeader title={''} />
            <br /> <br /> <br />
            {/****  */}
            <div className="flex w-[90%] items-center justify-between">
                <h1>Caixas</h1>
                <Link to="/c2c/account" className="bg-black rounded-[50px] p-[2px] text-white w-[100px] text-center ">Criar conta</Link>
            </div>
            {/****  */} <br />
            <div className="flex items-center w-[90%] bg-white p-[10px] rounded-[10px] mt-[10px] ">
                <div className="w-[60px] h-[60px] bg-gray-300 rounded-[50px] mr-[10px]"></div>
                <div className="flex flex-col">
                    <h1>Eloime Masiala (Caixa N3) </h1>
                    <span className="text-[13px]">Saldo: 150.00 USDT</span>
                    <span className="text-[13px] text-gray-500">Bai/Express/Paypay/Bic/BFA</span>
                </div>
            </div>
            {/****  */}



           
            
            {/****  */}
        </div>
    );
}