import * as React from 'react';
import { shopPrice, categorieDatas } from '../../../app/datas';

const LeftHeader = () => {
    return (
        <div className="is-desktop left-header flex min-w-[300px] pr-[20px]  max-w-[270px] w-[80%] flex-col items-center h-[100vh] m-[20px] " >
            <h2 className="self-start text-[28px] " >Filter</h2>
            <hr className="w-full border mt-[10px] mb-[20px] " />
            {/* */}
            <div className="flex w-full">
                <input type="checkbox" />
                <span className="text-[18px] ml-[10px] " >Coupon Offers</span>
            </div>
            <div className="flex w-full mt-[10px] ">
                <input type="checkbox" />
                <span className="text-[18px] ml-[10px] " >Coupon Offers</span>
            </div>
            <hr className="w-full border mt-[20px] mb-[20px] " />
            {/* * */}
            <div className="w-full flex-col items-center" >
                <div className="flex justify-between w-full" >
                    <h2 className="text-[20px]" >Price</h2>
                    <h2 className="text-[20px] text-gray-500" >+</h2>
                </div>
                <div className="flex flex-wrap w-full mt-[15px] ">
                    {shopPrice.map((ls, key) => (
                        <button className="p-[5px] text-[13px] w-[40%] m-[10px] border border-gray-300 rounded-[5px] min-h-[40px] " key={key} >
                            R${ls.from}-R${ls.to}
                        </button>
                    ))}
                </div>
                <div className="flex">
                    <input type="text"
                        placeholder="Min"
                        className="text-[15px] border rounded-[10px] w-[30%] border-gray-300 p-[10px] m-[10px] "
                    />
                    <input type="text"
                        placeholder="Max"
                        className="text-[15px] border rounded-[10px] w-[30%] border-gray-300 p-[10px] m-[10px] "
                    />
                    <button className="p-[5px] text-[13px] w-[60px] m-[10px] rounded-[5px] min-h-[40px]" >Apply</button>
                </div>
            </div>
            <hr className="w-full border mt-[20px] mb-[20px] " />
            {/* * */}
            <div className="w-full flex-col items-center" >
                <div className="flex justify-between w-full" >
                    <h2 className="text-[20px]" >Department</h2>
                    <h2 className="text-[20px] text-gray-500" >+</h2>
                </div>
                {categorieDatas.slice(0, -10).map((ls, key)=> (
                    <div className="flex w-full mt-[10px] ">
                        <input type="checkbox" />
                        <span className="text-[14px] ml-[10px]">{ls._alt}</span>
                    </div>
                ))}
            </div>
            <hr className="w-full border mt-[20px] mb-[20px] " />
        </div>
    );
}

export default LeftHeader;