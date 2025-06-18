import * as React from 'react';
import { Link } from 'react-router-dom';
import {
    BiLogoFacebook,
    BiLogoTwitter,
    BiLogoInstagram,
    BiLogoTiktok,
    BiLogoYoutube,
    BiPhone,
    BiLogoWhatsapp,
    BiLogoGoogle,
    BiLogoApple
} from 'react-icons/bi';
import { AppLogo, AppLinks } from '../../../app/datas';

const FooterComponent = () =>{
    return(
        <div className={"flex flex-col items-center w-full bg-white mt-[80px]"}>
            <div className="w-full border-b border-gray-300" />
            <br /> <br />
            <div className="flex w-[93%] flex-wrap justify-between">
                {/*  * ***/}
                <div className="flex flex-col w-[90%] m-[10px] max-w-[300px]">
                    <div className="flex w-full h-[70px] ">
                        <img src={AppLogo} alt="AppLogo" className="max-w-[60px]" />
                        <div className="w-full flex flex-col">
                            <h2 className="text-[32px] text-gray-500 " >phone 
                                <b className="text-[32px] text-primary ml-[5px] ">plan</b> 
                            </h2>
                            <span className="text-[13px] text-primary">O seu consórcio de Iphone</span>
                        </div>
                    </div>
                    <br />
                    <h1 className="text-[15px] m-[10px] ">Segue o Phone Plan nas redes sociais</h1>
                    <br />
                    <div className="flex flex-wrap items-center justify-between w-full">
                        <a href="#" className="" > <BiLogoFacebook size={30} /> </a>
                        <a href="#" className="" > <BiLogoTwitter size={30} /> </a>
                        <a href="#" className="" > <BiLogoInstagram size={30} /> </a>
                        <a href="#" className="" > <BiLogoTiktok size={30} /> </a>
                        <a href="#" className="" > <BiLogoYoutube size={30} /> </a>
                    </div>
                    <h1 className="text-[15px] m-[10px] ">Baixe o App do Phone Plan</h1>
                    <br />
                    <div className="flex w-full items-center justify-between">
                        <a href="#" className="flex items-center border border-gray-300 rounded-[5px] w-[150px] h-[50px] p-[10px] mr-[15px] " >
                            <BiLogoGoogle size={25} color='black' />
                            <div className="flex flex-col ml-[10px] ">
                                <span className="text-[10px] text-black">Indisponível no</span>
                                <h1 className="text-[15px] text-black" >Google Play</h1>
                            </div>
                        </a>
                        <a href="#" className="flex items-center border border-gray-300 rounded-[5px] w-[150px] h-[50px] p-[10px] " >
                            <BiLogoApple size={25} color='black' />
                            <div className="flex flex-col ml-[10px] ">
                                <span className="text-[10px] text-black">Indisponível na</span>
                                <h1 className="text-[15px] text-black" >App Store</h1>
                            </div>
                        </a>
                    </div>
                    <br />
                    <Link className="p-[10px] border border-gray-300 rounded-[10px] text-center " >Parceiros e Investidores</Link>
                    <br />
                </div>
                {/*  * ***/}
                <div className="flex flex-col w-[90%] m-[10px] max-w-[300px]">
                    <h1 className="text-primary text-[15px] " >Fale com um especialista</h1>
                    <span className="text-gray-500 mt-[10px]">São Paulo  <a href="tel:11444555" className="text-primary" >(11) 444 555</a> </span>
                    <span className="text-gray-500 mt-[10px]">Outras regiões <a href="tel:11444555" className="text-primary" >(11) 444 555</a> </span>
                    <a href="#" className="w-full flex items-center justify-center p-[10px] rounded-[50px] bg-green-500 mt-[10px] " >
                        <BiLogoWhatsapp size={25} />
                        <span className="ml-[15px]" >WhatsApp(11) 444 555</span>
                    </a>
                </div>
                {/*  * ***/}
                <div className="flex flex-col w-[90%] m-[10px] max-w-[300px]">
                    <h1 className="text-primary text-[15px] " >Já é Phone plan e precisa de ajuda?</h1>
                    <span className="text-gray-500 mt-[10px]">
                        Nosso time está por aqui de segunda a sexta, das 9h às 18h (exceto feriados). Prefere e-mail? É só escrever <br />
                        <a href="mail:ajuda@phoneplan.com.br" className="text-primary" >ajuda@phoneplan.com.br</a> 
                    </span>
                    <br />
                    <h1 className="text-primary text-[15px] " >Quer conquistar com o Phone Plan?</h1>
                    <span className="text-gray-500 mt-[10px]">
                        Simule aqui mesmo no site ou fale com um dos nossos especialistas — estamos disponíveis de segunda a sexta, das 9h às 23h (exceto feriados).
                        Se você é do time do e-mail, anota aí: <br />
                        <a href="mail:info@phoneplan.com.br" className="text-primary" >info@phoneplan.com.br</a> 
                    </span>
                </div>
                {/*  * ***/}
                <div className="flex flex-col w-[90%] m-[10px] max-w-[300px]">
                    <h1 className="text-primary text-[15px] " >Links Rápidos</h1>
                    {AppLinks.map((ls, key)=> (
                        <Link to={ls._to} key={key} className="text-gray-500 mt-[10px] mb-[10px]" >{ls._name}</Link>
                    ))}
                </div>
            </div>
            <br />
            <div className="w-full border-b border-gray-300" />
            <br />
            <div className="flex w-[90%] items-center justify-center flex-wrap ">
                {AppLinks.slice(4).map((ls, key)=> (
                    <Link to={ls._to} key={key} className="text-gray-500 text-[13px] flex items-center" >
                        {ls._name} <span className="text-gray-500 mt-[10px] m-[10px]">|</span>
                    </Link>
                ))}
            </div>
            <br />
        </div>
    );
}


export default FooterComponent;