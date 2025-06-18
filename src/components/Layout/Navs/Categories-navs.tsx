import * as React from 'react';
import { Link } from 'react-router-dom';
import { categorieDatas } from '../../../app/datas';
const CategorieNavs = () =>{
    return (
        <div className="is-desktop flex w-full flex-col items-center border pb-[20px] ">
            <div className="categorie-nav w-full flex items-center justify-start overflow-auto">
                {categorieDatas.slice(1, 10).map((ls,key) => (
                    <Link key={key}  to={'/categories/'+ ls._key} className={ls._cls}>
                        {ls._alt}
                    </Link>
                ))}
            </div>
            <div className=" flex items-center justify-center mib-b w-[97%] h-[50px] rounded-[10px]">
                <div className="w-[60px] mr-[20px] h-[50px] " ></div>
                <h2 className="text-white text-[20px] " >FATHER'S DAY SALE: UP TO 70% | SHOW NOW</h2>
            </div>
        </div>
    );

}  


export default CategorieNavs