import React, {useState} from 'react';
import HomeHeader from '../../components/Layout/Header/Home-header';
import FooterComponent from '../../components/Layout/Footer/Footer-component';
import { BiCart, BiChevronLeft } from 'react-icons/bi';
import ShopCards from '../../components/Cards/Shop-card';
import CheckoutForm from '../../components/forms/Checkout-form';


const ShopCart = () => {
    const [openCheckout, setCheckout] = useState('out');
    return (
        <>
            <HomeHeader title={'My cart'} />
            {/* */}
            <div className="is-desktop flex w-full flex-col ">
                <h2 className="flex text-[20px] items-center m-[20px] ">
                    Your cart <BiCart size={20} />
                </h2>
                <div className="flex ml-[20px] ">
                    <BiCart size={40} color='black' />
                    <p className="max-w-[70%] ml-[10px] ">
                        Buy confidently with Muana watch Purchase Protection program for buyres, get a full
                        refund in the rate case your item doesn't arrive, arrives damaged, or isn't as described. See eligibility.
                    </p>
                </div>
            </div>
            {/* */}
            <div className="mob-scroll flex w-screen justtify-start">
                {/* * */}
                <div className="mob-scroll flex items-center flex-col items-center  w-full max-w-[900px] ">
                    <div className="is-desktop flex flex-col">
                        <br />
                    </div>
                    {/* * */}
                    <div className="is-mobils flex flex-col h-[60px] " />
                    <ShopCards />
                    <ShopCards />
                    <ShopCards />
                    <ShopCards />
                    <ShopCards />
                    {/* from mobile */}
                    <div className="is-mobils h-[180px] "></div>
                    <div className="is-mobils chek-1-mob flex flex-col bg-white pt-[20px] items-center h-[170px]  w-full fixed bottom-[0] shadow-md ">

                        <div className="w-[90%] flex items-center m-[10px] justify-between">
                            <span className="text-[13px] text-gray-500">SubTotal</span>
                            <h1  className="text-[13px]">R$990.00</h1>
                        </div>
                        <div className="w-[90%] flex items-center m-[10px] justify-between">
                            <span className="text-[13px] text-gray-500">Total</span>
                            <h1  className="text-[13px]">R$990.00</h1>
                        </div>
                        <hr className="w-[90%]" />
                        <button className="w-[90%] p-[10px] bg-black text-white rounded-[50px] mt-[15px] "
                            onClick={()=> setCheckout('active') }
                        >Process checkout</button>
                    </div>
                    {/* from mobile end */}
                </div>
                {/* * */}
                <div className={"checkout-form flex flex-col items-center justify-start w-[50%] m-[20px] max-w-[500px] " + openCheckout}>
                    {/* * */}
                    <div className="is-mobils is-hd-back flex items-center justify-between w-full fixed top-[0] shadow-md bg-white  ">
                        <button className="flex items-center justify-center p-[10px] w-[35px] h-[35px] bg-gray-200 rounded-[50px] m-[5px]"
                            onClick={()=> setCheckout('out') }
                        >
                            <BiChevronLeft size={18} color="gray" />
                        </button>
                        <h2>Checkout</h2>
                        <button className="p-[10px] w-[35px] h-[35px] rounded-[50px] m-[5px] " />
                    </div>
                    <div className="is-mobils flex flex-col">
                        <br /> <br /><br />
                    </div>
                    {/* * */}
                   <CheckoutForm />
                   <br /> <br />
                </div>
                {/* * */}
            </div>

            {/* * */}
            <FooterComponent screen={'is-desktop'} />
        </>
    );
}

export default ShopCart;