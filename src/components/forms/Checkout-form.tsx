import * as React from 'react';
import pxIcon from '../../assets/images/pix.png';
import { BiLogoWhatsapp } from 'react-icons/bi';

const CheckoutForm = () => {
    return (
        <div className="check-form flex flex-col items-center w-[90%]">
            <h1 className="m-[10px] self-start text-[20px] " >Order summary</h1>
            <hr className="w-full border border-gray-200 mt-[10px] mb-[10px]" />
            <div className="flex flex-col w-full">
                <span className="text-gray-500 mt-[10px] mb-[5px] " >Promo/Referral code</span>
                <div className="flex items-center justify-between h-[40px] p-[10px] border border-gray-300 rounded-[5px] ">
                    <input type="text" placeholder="Enter promo code" />
                    <button className="text-gray-500 p-[5px] " >Apply</button>
                </div>
            </div>
            <hr className="w-full border border-gray-200 mt-[20px] mb-[10px]" />
            <div className="flex w-full justify-between items-center mt-[5px] ">
                <span className="text-[14px] " >Item(s) total</span> <span className="text-[14px] ">R$602.13</span>
            </div>
            <div className="flex w-full justify-between items-center mt-[5px] ">
                <span className="text-[14px] " >Shop discount</span> <span className="text-[14px] ">-R$196.97</span>
            </div>
            <hr className="w-full border border-gray-200 mt-[20px] mb-[10px]" />
            <div className="flex w-full justify-between items-center mt-[5px] ">
                <span className="text-[13px] ">Subtotal</span> <span className="text-[13px] ">R$405.16</span>
            </div>
            <div className="flex w-full justify-between items-center mt-[5px] ">
                <span className="text-[13px] ">Shipping</span> <span className="text-[13px] ">R$31.00</span>
            </div>
            <div className="flex w-full justify-between items-center mt-[5px] ">
                <span className="text-[13px] ">Tax*</span> <span className="text-[13px] ">R$11.55</span>
            </div>
            <hr className="w-full border border-gray-200 mt-[20px] mb-[10px]" />
            <div className="flex w-full justify-between items-center mt-[5px] ">
                <h1 className="text-[14px] " >Total(2 items)</h1> <h1 className="text-[14px] ">R$447.71</h1>
            </div>
            <span className="self-start text-[13px] mt-[20px] ">How you'll pay</span>
            <span className="self-start text-[13px] mt-[10px] ">Pay over 3 interest-fee installments 0% of R$447.47 via Pix</span>
            <div className="w-full flex flex-col items-center justify-center mt-[30px]">
                <button className="flex items-center justify-center p-[10px] w-full bg-green-500 text-black rounded-[50px] mb-[20px] " >
                    <BiLogoWhatsapp size={20} /> Checkout via Whatsapp
                </button>
                <span>Ou</span>
                <div className="flex items-center p-[10px] w-full border text-white rounded-[5px] mt-[10px] mb-[10px] cursor-pointer ">
                    <img src={pxIcon} alt="px" className="max-w-[40px] max-h-[40px] rounded-[5px] " />
                    <span className="text-black ml-[10px] " >Pix imediata 0% Fee </span>
                </div>
                <button className="p-[10px] w-full bg-blue-500 text-white rounded-[50px] mb-[10px] " >Checkout</button>
                <button className="p-[10px] w-full bg-black text-white rounded-[50px] mb-[10px] " >PayPal</button>
            </div>
        </div>
    );
}

export default CheckoutForm;