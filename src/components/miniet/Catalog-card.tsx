import * as React from 'react';
import { Link } from 'react-router-dom';

const CatalogoCard = ({name, to, pubsDatas, produts, labes}) => {
    return(
        <>
            <div className="catalog flex w-full items-center justify-center mt-[50px] ">
                <div className="w-[97%] flex justify-between items-center">
                    <h2 class="text-[20px] m-[20px] text-[var(--dark-grey)]">{name}</h2>
                    {labes ? (
                        <Link to={to} className="min-w-[130px] bg-black text-white p-[12px] m-[20px] text-center rounded-[10px]">
                            {labes}
                        </Link>
                    ):(
                        <div />
                    )}
                </div>
            </div>
            {/* */}
            <div className="flex w-full">
            </div>
        </>
    );
}

export default CatalogoCard;