import React from 'react';
import { Link } from 'react-router-dom';
const BannerComponent = ()=>{
    return (
        <div className="flex w-full items-center justify-center min-h-[500px] max-h-auto overflow-hidden bg-primary">
            <div className="banner-max w-[90%] flex justify-between items-center flew-wrap h-[500px]">
                <div className="banner-mob flex w-[100%] max-w-[600px] flex-col h-[500px] justify-center">
                    <span className="text-white text-[20px]">Condições especiais por tempo limitado</span>
                    <h1 className="text-white text-[50px]">Parcelas 35% menores!</h1>
                    <span className="text-white text-[20px] max-w-[80%] ">Aproveite para conquistar um smartphone melhor, pagando menos!</span>
                    <br />
                    <Link className="text-[20px] bg-white flex justify-center max-w-[300px] p-[10px] text-primary rounded-[5px]">
                        <h1 className="text-primary text-[18x] " >Asimular agora</h1>
                    </Link>
                </div>
                <div className="banne-1 w-[100%] max-w-[600px] h-[500px]" />
            </div>
        </div>
    );
}

export default BannerComponent;