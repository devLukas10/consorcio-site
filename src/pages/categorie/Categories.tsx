import * as React from 'react';
import HomeHeader from '../../components/Layout/Header/Home-header';
import CategorieNavs from '../../components/Layout/Navs/Categories-navs';
import CatalogoCardContent from '../../components/Cards/Catalog-card-content';
import FooterComponent from '../../components/Layout/Footer/Footer-component';
import LeftHeader from '../../components/Layout/Header/Left-header';
import { tradingDatas, categorieDatas } from '../../app/datas';

// test

const Categories = () => {
    return(
        <>
            <HomeHeader />
            <CategorieNavs />
            <div className="flex w-screen">
                {/* */}
                <LeftHeader />
                {/* */}
                <div className="cates-box flex w-full justify-center flex-wrap mr-[20px] ">
                    {/* */}
                    <div className="w-full flex items-center" >
                        {/* */}
                        {/* */}
                        <div className="categorie-nav w-full flex items-center justify-start overflow-x-[scroll] mt-[20px] ">
                            {categorieDatas.slice(0, 10).map((ls,key) => (
                                <button key={key} className={ls._cls + " p-[10px] m-[10px] rounded-[5px] "}>
                                    {ls._alt}
                                </button>
                            ))}
                        </div>
                        {/* */}
                    </div>
                    {/* */}
                    <div className="mb-margin w-full flex justify-between items-center mb-[20px] ">
                        <h2 className="text-[20px] m-[10px] " >Men's Department</h2>
                        <span className="mr-[20px] text-gray-500 " >{tradingDatas.length} results |</span>
                    </div>
                    {/* */}
                    {tradingDatas.map((ls: any, key: any)=> <CatalogoCardContent items={ls} key={key} /> )}
                    {/* */}
                </div>
            </div>
            {/* */}
            <FooterComponent screen={'is-desktop'} />       
        </>
    );
}

export default Categories;