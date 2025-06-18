import React, {useState} from 'react';
import HomeHeader from '../../components/Layout/Header/Home-header';
import CategorieNavs from '../../components/Layout/Navs/Categories-navs';
import FooterComponent from '../../components/Layout/Footer/Footer-component';
import { BiHeart, BiShareAlt , BiCheckCircle} from 'react-icons/bi';
import CategorieLabels from '../../components/Layout/Navs/Categories-labels';
import CatalogoCard from '../../components/miniet/Catalog-card';
import { produtsDatas, tradingDatas } from '../../app/datas';


const Single = () => {
    const [MODEL, setModel] = useState('cover');
    return (
        <> 
            <HomeHeader title={''} />
            <CategorieNavs />
            {/* */}
            <div className="is-mobils h-[30px]" />
            <div className="sigle-widgt flex w-full items-start justify-center mt-[30px]">
                <div className="sigle-widgt-1 sigle-widgt-2 flex w-[60%] items-start">
                    <div className="sigle-widgt-3 flex flex-col items-start">
                        <div 
                            className="cover cursor-pointer w-[60px] h-[60px] rounded-[10px] border border-gray-300 m-[10px]"
                            onClick={()=> setModel('cover')}
                        />
                        <div 
                            className="cover1 cursor-pointer w-[60px] h-[60px] rounded-[10px] border border-gray-300 m-[10px]"
                            onClick={()=> setModel('cover1')}
                        />
                        <div 
                            className="cover2 cursor-pointer w-[60px] h-[60px] rounded-[10px] border border-gray-300 m-[10px]"
                            onClick={()=> setModel('cover2')}
                        />
                    </div>
                    {/* * */}
                    <div className={MODEL +" w-[100%] h-[50vh] max-h-[500px]"} >
                        <div className="flex justify-end ">
                            <button className="flex items-center justify-center w-[45px] h-[45px] bg-gray-200 rounded-[10px] m-[10px] ">
                                <BiShareAlt size={20} color='gray' />
                            </button>
                            <button className="flex items-center justify-center w-[45px] h-[45px] bg-gray-200 rounded-[10px] m-[10px] ">
                                <BiHeart size={20} color='gray' />
                            </button>
                        </div>
                    </div>
                </div>
                {/* */}
                <div className="sigle-widgt-4 flex flex-col w-[48%] ml-[50px] max-w-[400px] items-center">
                    <div className="flex items-center justify-between w-full ">
                        <h1 className="text-[18px]" >Tissot <b className="text-[18px] text-blue-600">Father's Day Sale</b> </h1>
                        <span className="text-[13px]">7 Reviews</span>
                    </div>
                    <span className="text-[15px] text-gray-500 self-start" >PRX Quartz Blue Dial Men's Watch</span>
                    <span className="text-[13px] text-gray-500 self-start">Item No. T137.410.11.041.00</span>
                    <div className="flex items-center w-full mt-[10px] mb-[10px] ">
                        <span className="flex mr-[10px] items-center justify-center text-center text-blue-600 bg-blue-200 p-[5px] min-h-[24px] text-[10px] rounded-[5px]">
                            IN STOCK
                        </span>
                        <span className="flex mr-[10px] items-center justify-center text-center text-green-800 bg-green-200 p-[5px] min-h-[24px] text-[10px] rounded-[5px]">
                            30% OFF
                        </span>
                        <BiCheckCircle />
                        <span className="ml-[10px]">Condition: New</span>
                    </div>
                    <h2 className="self-start text-[18px] text-gray-500">Retail$415.00 Was R$336.99</h2>
                    <h1 className="self-start text-[25px]">R$289.00</h1>
                    <span className="self-start text-[14px] text-gray-500">
                        4 interest-free payments or as low as
                        <b className="self-start text-[13px] text-black"> $27/mo</b> with Affirm. Prequalify now
                    </span>
                    <button
                        className="w-full p-[10px] bg-black text-white rounded-[10px] mt-[15px] mb-[20px] "
                    >Add To Bag
                    </button>
                    {/* * */}
                    <hr className="border w-full mb-[15px]" />
                    <div className="flex flex-col w-full">
                        <h1>Product Details</h1> <br />
                        <h1>General</h1>
                        <div className="flex items-center full bg-gray-200 p-[10px] h-[30px] rounded-[5px] mt-[10px] ">
                            <h2 className="text-[13px]" >Box Type</h2>
                            <span className="text-[13px] text-gray-500 ml-[20px] ">Original Box</span>
                        </div> 
                        <br />
                        <h1>Case</h1>
                        <div className="flex items-center full bg-gray-200 p-[10px] h-[30px] rounded-[5px] mt-[10px] ">
                            <h2 className="text-[13px]">Case Diameter</h2>
                            <span className="text-[13px] text-gray-500 ml-[20px] ">40 mm</span>
                        </div>
                        <div className="flex items-center full bg-gray-200 p-[10px] h-[30px] rounded-[5px] mt-[10px] ">
                            <h2 className="text-[13px]">Case Thickness</h2>
                            <span className="text-[13px] text-gray-500 ml-[20px] ">10.4 mm</span>
                        </div>
                        <div className="flex items-center full bg-gray-200 p-[10px] h-[30px] rounded-[5px] mt-[10px] ">
                            <h2 className="text-[13px]">Case Material</h2>
                            <span className="text-[13px] text-gray-500 ml-[20px] ">Stainless Steel</span>
                        </div>
                        <div className="flex items-center full bg-gray-200 p-[10px] h-[30px] rounded-[5px] mt-[10px] ">
                            <h2 className="text-[13px]">Case Shape</h2>
                            <span className="text-[13px] text-gray-500 ml-[20px] ">Round</span>
                        </div>
                        <div className="flex items-center full bg-gray-200 p-[10px] h-[30px] rounded-[5px] mt-[10px] ">
                            <h2 className="text-[13px]">Case Back</h2>
                            <span className="text-[13px] text-gray-500 ml-[20px] ">Solid</span>
                        </div>
                        {/* * */}
                        <br />
                        <h1>Description</h1>
                        <span>
                            Stainless steel case with a stainless steel bracelet.
                            Fixed stainless steel bezel. 
                            Blue dial with luminous silver-tone 
                            hands and index hour markers. Minute markers 
                            around the outer rim. Dial Type: Analog.
                            Luminescent hands and markers.
                            Date display at the 3 o'clock position.
                            ETA caliber F06.115 quartz movement.
                            Scratch resistant sapphire crystal.
                            Solid case back. Round case shape.
                            Case size: 40 mm. Case thickness: 10.4 mm. 
                            Fold over clasp with a safety release.
                            Water resistant at 100 meters / 330 feet.
                            Functions: date, hour, minute, second, 
                            battery eol indicator. T-classic Series.
                            Casual watch style. Watch label: Swiss Made.
                            Tissot T-Classic Quartz Blue Dial Men's
                            Watch T137.410.11.041.00.
                        </span>
                        {/* * */}
                        <div className="flex flex-col mt-[10px] bg-blue-100 p-[10px] min-h-[24px] rounded-[5px]">
                            <h2>Easy Returns</h2>
                            <p className="text-[13px] text-gray-600">This item can be returned within 30 days. View our return policy</p>
                        </div>
                        <div className="flex flex-col mt-[10px] bg-blue-100 p-[10px] min-h-[24px] rounded-[5px]">
                            <h2>Need Help?</h2>
                            <p className="text-[13px] text-gray-600"> Call our Jomashop customer service team at +1 877-834-1434 . Email or Chat by visiting our Customer Service center. </p>
                        </div>
                        <div className="flex flex-col mt-[10px] bg-blue-100 p-[10px] min-h-[24px] rounded-[5px]">
                            <h2>USA Shipping</h2>
                            <p className="text-[13px] text-gray-600">All of our items ship from the United States. Learn more</p>
                        </div>
                    </div>
                    
                    {/* * */}
                </div>
                {/* */}
            </div>
            {/* */}
            <hr className="w-full border mt-[30px] is-desktop" />
            <CatalogoCard
                name={"You Also Like"}
                to={'/categories/all'}
                pubsDatas={[]}
                produts= {tradingDatas.slice(6, 16)}
                labes={false}
            />
            <CatalogoCard
                name={"Recently Viewed"}
                to={'/categories/all'}
                pubsDatas={[]}
                produts= {tradingDatas.slice(6, 11)}
                labes={false}
            />
            <CategorieLabels
                datas={produtsDatas.slice(0, -4)}
            />
            {/* */}
            <FooterComponent screen={'is-desktop'} />
        </>
    );
}

export default Single;