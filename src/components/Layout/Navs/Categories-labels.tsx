import * as React from 'react';
import { Link } from 'react-router-dom';
const CategorieLabels = ({datas})  => {
    return (
        <div className="categorie-label flex-col flex w-full">
            <h1 className="is-mobils text-[18px] mt-[25px] ml-[15px] " >Categorias</h1>
            <div className="nav-left flex m-[10px] flex flex-wrap justify-between w-[95%]">
                {datas.map((ls: any, key: any) => (
                    <Link to="/categories/all" key={key} className="min-w-[200px] m-[10px] rounded-[10px]">
                        <div style={{backgroundImage: "url("+ls.url+")"}} className="w-full h-[100px] bg-blue-100 rounded-[10px]"></div>
                        <h2 className="mt-[10px] text-[11pt]">{ls.model}</h2>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default CategorieLabels;