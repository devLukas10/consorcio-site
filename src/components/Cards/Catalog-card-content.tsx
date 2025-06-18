import * as React from 'react';
import { BiHeart} from 'react-icons/bi';
import { Link } from 'react-router-dom';

const CatalogoCardContent = ({items, key}) => {
    return (
        <Link to={'/single/'+ items.id} className="catalog-card min-w-[180px] max-w-[250px] w-[40%] rounded-[10px] m-[10px] mb-[20px]" key={key} >
            {/* */}
            <div className="card-cover w-full h-[250px]  bg-blue-100 rounded-[10px]" style={{backgroundImage: `url(${items.url})`}} />
            <h2 className="text-gray mt-[10px]">{items.model}</h2>
            <p className="text-gray-500 mt-[10px] mb-[20px]">{items.descript}</p>
            
            <div className="flex items-center justify-between mt-[10px] ">
                <h1 className="text-[18px]" >R${items.price}</h1>
                <span className="flex items-center justify-center text-center text-green-800 bg-green-200 p-[5px] min-h-[24px] text-[10px] rounded-[5px]">
                    {items.upTo}% OFF
                </span>
            </div>
            <h2 className="text-gray-500 text-[13px] mt-[10px] ">Taxs* ( R$ {items.price / 80}) </h2>
            <div className="flex items-center justify-between ">
                <p className="text-[12px] mt-[10px] " >***** 4.05 </p>
                <button className="flex items-center justify-center h-[30px] w-[80px] border border-blue-600 text-blue-700 rounded-[5px] mt-[10px] ">
                    <BiHeart size={15} />
                    <span className="ml-[5px]" >Watch</span>
                </button>
            </div>
            {/* */}
        </Link>
    );
}
export default CatalogoCardContent;