import * as React from 'react';
import { BiTrash, BiSolidHeart, BiPencil } from 'react-icons/bi';
const ShopCards = () => {
    return (
        <div className="cart-cards flex w-[92%] m-[5px] p-[5px] rounded-[5px] shadow-md ">
           <div className="cover w-[80px] h-[80px] rounded-[10px] bg-gray-500 " ></div>
           <div className=" w-full flex flex-col h-[100%] ml-[10px]">
                <div className="flex justify-between w-full items-center mt-[10px] ">
                    <h2 className="text-[13px]">Models</h2>
                    <div className="flex">
                        <button className="mr-[10px]" >
                            <BiSolidHeart size={18} color="orange" />
                        </button>
                        <button className="mr-[10px]" >
                            <BiPencil size={18} color="gray" />
                        </button>
                        <button>
                            <BiTrash size={18} color="gray" />
                        </button>
                    </div>
                </div>
                <span className="text-gray-500 text-[12px] " >description</span>
                <div className="flex items-center justify-between w-full">
                    <h1 className="text-[12px] " >R$330.00</h1>
                    <div className="flex items-center justify-center rounded-[50px] p-[5px] bg-gray-200 h-[30px] ">
                        <button className="p-[10px]">-</button>
                        <button className="p-[10px] text-[12px] " >1</button>
                        <button className="p-[10px]">+</button>
                    </div>
                </div>
           </div>
        </div>
    );
}

export default ShopCards;