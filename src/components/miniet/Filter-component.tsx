import * as React from 'react';
import { BiFilter } from 'react-icons/bi';

import { categorieDatas } from '../../app/datas';

const FilterComponent = () => {
    return (
        <div className="flex-col flex items-center p-[10px] min-w-[60px] h-[50px] rounded-[5px] border border-gray-300 mr-[10px] relative cursor-pointer">
            <div className="flex items-center h-[50px] mt-[3px] justify-center">
                <span className="mr-[5px]">DEFAULT</span>
                <BiFilter />
            </div>
            <div className="filter-card flex-col flex items-start shadow-md p-[5px] rounded-[5px]">
                {categorieDatas.map((ls, key) =>{
                    <button
                        key={key}
                        className={ls._cls + " w-full"}
                    >
                        {ls._alt}
                    </button>
                })}
            </div>
        </div>
    );
}

export default FilterComponent;