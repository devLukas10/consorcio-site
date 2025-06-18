import * as React from 'react';
import { BiHeart, BiCart } from 'react-icons/bi';

const MinCatalogoCard = () => {
    return (
        <div className="flex flex-col w-full m-[10px] ">
            <div className="flex items-center" >
                <div className="w-[100px] h-[100px] bg-gray-200 rounded-[5px] mr-[15px] "></div>
                <div className="flex flex-col ">
                    <h1>Smartwatch 748</h1>
                    <p className="text-[13px]">Descriptions</p>
                    <h1>R$350.00</h1>
                    <h2 className="text-gray-500 text-[13px]" >R$350.00</h2>
                </div>
            </div>
            <div className="flex items-center mt-[15px] " >
                <button className="flex items-center bg-gray-200 rounded-[5px] p-[5px] mr-[10px] " >
                    <BiHeart size={20} />
                </button>
                <button className="flex w-[100%] justify-center items-center rounded-[5px] text-blue-500 p-[5px] " >
                    <span className="mr-[10px] " >Add to cart</span>
                    <BiCart size={18} />
                </button>
            </div>
        </div>
    );
}

export default MinCatalogoCard;