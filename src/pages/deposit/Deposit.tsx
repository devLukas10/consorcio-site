import * as React from 'react';
import BackHeader from '../../components/Layout/Header/Back-header';
import { BiChevronRight } from 'react-icons/bi';
import { Link } from 'react-router-dom';
export default function Deposit (){
    return (
        <>
            <BackHeader title={''} />
            <br /> <br />
            {/*    */}
            <div className="flex w-full flex-col items-center">
                {/******  */}
                <div className="w-[95%] bg-white rounded-[20px] p-[10px] mt-[20px] flex flex-col">
                    <h2 className="mb-[15px] text-[20px]">Criptomoeda</h2>
                    {/******  */}
                    <Link to="/deposit/cryptos" className="flex w-full h-[60px] items-center justify-between border-b border-gray-300">
                        <div className="flex items-center">
                            <div className="w-[40px] h-[40px] bg-gray-300 rounded-[50px] mr-[10px]"></div>
                            <span className="text-[15px]" >USDT/TRC20</span>
                        </div>
                        <BiChevronRight size={30} color='gray'  />
                    </Link>
                    {/******  */}
                    <br />
                </div>
                {/******  */}
                <div className="w-[95%] bg-white rounded-[20px] p-[10px] mt-[20px] flex flex-col">
                    <h2 className="mb-[15px] text-[20px]">C2C</h2>
                    {/******  */}
                    <Link to="/deposit/c2c" className="flex w-full h-[70px] items-center justify-between border-b border-gray-300">
                        <div className="flex items-center">
                            <div className="w-[40px] h-[40px] bg-gray-300 rounded-[50px] mr-[10px]"></div>
                            <div className="flex flex-col">
                                <span className="text-[15px]" >C2C (Caixa) </span>
                                <span className="text-[15px] text-gray-500 " >Bancos / Carteira (local)</span>
                            </div>
                        </div>
                        <BiChevronRight size={30} color='gray'  />
                    </Link>
                    {/******  */}
                    <br />
                </div>
                {/******  */}
            </div>
        </>
    );
}