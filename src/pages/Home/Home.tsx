import React from 'react';
import { Link } from 'react-router-dom';
import HomeHeader from '../../components/Layout/Header/Home-header';
import BannerComponent from '../../components/miniet/Banner-component';
import FooterComponent from '../../components/Layout/Footer/Footer-component';
import {
    BiCheck, BiLock, BiDollar, 
    BiCalendarMinus, BiTrophy,
    BiLogoGoogle, BiLogoApple,
    BiChevronDown, BiRightDownArrowCircle
} from 'react-icons/bi';
import {FaUserAlt } from 'react-icons/fa';
import {
    consertuimDataLabel, consertuimDataLabel002, 
    consertuimBlogComments,consertuimFAQ
} from '../../app/datas';


export default function Home (){

    // open hide FAQ
    const handleHdes = (ev: any) => {
        let el = document.getElementById(`${ev}`);
        let cls = el?.classList[el?.classList.length - 1];
        if (cls === 'faq-out'){
            el?.classList.add('active');
            return;
        }
        el?.classList.remove('active');
    }


    return (
        <>
            {/* * * */}
            <HomeHeader
                ishome = {false}
            />
            <br /> <br /> <br />
            {/* * * */}
            <BannerComponent />
            {/* * * */}
            <div className="w-screen flex items-center flex-col mb-[20px] ">
                <br /> <br />
                {/* * consorcio types and plains  * */}
                <div className="mob-container flex w-[90%] flex-col ">
                    <h2 className="text-[30px] m-[10px] text-dark max-w-[90%]" >Conheça os planos do Consórcio Phone Plan</h2>
                    <br />
                    <div className="mob-container-2 w-full flex flex-wrap items-center justify-between">
                        {consertuimDataLabel.map((ls, key)=> (
                            <div key={key} 
                            className="mob-min-card w-[80%] m-[10px] flex flex-col justify-between max-w-[380px] h-[450px] p-[20px]
                                rounded-[15px] border border-gray-300 hover:border-primary ">
                                <img src={ls._img} alt="smartphone" className="w-full h-[200px] rounded-[10px]" />
                                <h1 className="text-[20px]">{ls._title}</h1>
                                <span className="text-gray-500 text-[15px] " >{ls._description} </span>
                                <Link to="" className="w-full p-[10px] rounded-[5px] border border-primary text-blue-700 text-center text-[18px] " >Saiba mais</Link>
                            </div>
                        ))}
                    </div>
                </div>
                {/* * conheça consorcio * */}
                <div className="mob-container flex w-[90%] flex-wrap items-center justify-between mt-[80px] ">
                    <div className="flex flex-col w-[90%] justify-center max-w-[575px] m-[10px] h-[300px]">
                        <h2 className="text-[40px] text-dark" >Conheça o consórcio em apenas 2 minutos</h2>
                        <span className="text-gray-500" >
                            No vídeo ao lado, você entende rapidinho o que é consórcio e como o Phone Plan te acompanha em cada etapa, do início à conquista!
                        </span>
                    </div>
                    <div className="mob-min-card flex flex-col w-[90%] max-w-[575px] m-[10px] h-[400px]">
                        <div className="w-full flex justify-center items-center h-[400px] rounded-[15px] bg-gray-200 ">
                            <span className="text-gray-500 text-[20px]">Video indisponível</span>
                        </div>
                    </div>
                </div>
                {/* * Beneficios * */}
                <div className="mob-container flex w-[90%] flex-col mt-[80px]">
                    <h2 className="text-[30px] w-[90%] m-[10px] text-dark">Benefícios para quem faz um consórcio</h2>
                    <br />
                    <div className="mob-min-card w-full flex flex-wrap items-center justify-between">
                        <div className="mb-card-m flex flex-col max-w-[250px] ">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiCheck size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">Todos os planos são sem juros.</h1>
                        </div>
                        <div className="mb-card-m flex flex-col max-w-[250px]">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiCalendarMinus size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">Parcelas reduzidas até a contemplação.</h1>
                        </div>
                        <div className="mb-card-m flex flex-col max-w-[250px]">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiLock size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">Grupos com qualidade e segurança.</h1>
                        </div>
                        <div className="mb-card-m flex flex-col max-w-[250px]">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiDollar size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">Use parte do seu crédito para potencializar o lance.</h1>
                        </div>
                    </div>
                </div>
                {/* * comentarios * */}
                <div className="mob-container flex w-[90%] flex-col mt-[80px]">
                    <h2 className="text-[30px] m-[10px] text-dark" >A palavra de quem já realizou um sonho com a gente</h2>
                    <br />
                    <div className="mob-container-2 w-full flex flex-wrap items-center justify-between">
                        {consertuimBlogComments.map((ls, key)=> (
                            <div key={key}
                                className="mob-min-card w-[80%] m-[10px] flex flex-col max-w-[380px]  min-h-[330px] p-[20px] rounded-[15px] border border-gray-300">
                                <h1 className="text-[20px]">{ls._name}</h1>
                                <br />
                                <span className="text-gray-500 text-[15px] " >"{ls._description}"</span>
                            </div>
                        ))}                        
                    </div>
                </div>
                {/*** Conquiste mais sonhos do seu jeito. ***  */}
                <div className="flex flex-col w-screen bg-primary items-center justify-center mt-[50px]">
                    <br /> <br /> <br />
                    <h2 className="text-[30px] text-white max-w-[90%]" >Conquiste mais sonhos do seu jeito.</h2>
                    <span className="text-[15px] text-white max-w-[90%] mt-[5px] ">No Phone plan você pode escolher a opção que faça mais sentido para o seu orçamento.</span>
                    <br /> <br />
                    <div className="car-reverse-2 flex w-[90%] items-center justify-center">
                        {/*** ** */}
                        <div className="flex flex-col w-full max-w-[500px] min-h-[510px] bg-white rounded-[20px] p-[30px] m-[10px] ">
                            <br />
                            <h1 className="flex items-center justify-center p-[10px] bg-primary text-white rounded-[50px] w-[100px] h-[30px] text-[20px] ">
                                Plano
                            </h1>
                            <h1 className="text-primary text-[30px]">Integral</h1>
                            <h1 className="text-dark text-[25px]">Taxa a partir de 9,99%</h1>
                            <br />
                            <div className="flex items-center">
                                <BiRightDownArrowCircle size={30} />
                                <h2 className="text-[20px] ml-[15px] ">Como funciona?</h2>
                            </div>
                            <br />
                            <span className="text-gray-500">
                                Você paga o valor total da parcela durante o contrato do seu consórcio e aproveita as
                                vantagens da <b className="text-dark">menor taxa do mercado</b>. <br /> <br />
                                <b className="text-dark">É perfeito para quem quer..</b> <br /> <br />
                                um plano estável e a garantia de uma taxa de administração menor.
                            </span>
                        </div>
                        {/*** ** */}
                        <div className="flex flex-col w-full max-w-[500px] min-h-[510px] bg-white rounded-[20px] p-[30px] m-[10px] ">
                            <br />
                            <h1 className="flex items-center justify-center p-[10px] bg-primary text-white rounded-[50px] w-[100px] h-[30px] text-[20px] ">
                                Plano
                            </h1>
                            <h1 className="text-primary text-[30px]">Paga Metade</h1>
                            <h1 className="text-dark text-[25px]">Taxa a partir de 13,99%</h1>
                            <br />
                            <div className="flex items-center">
                                <BiRightDownArrowCircle size={30} />
                                <h2 className="text-[20px] ml-[15px] ">Como funciona?</h2>
                            </div>
                            <br />
                            <span className="text-gray-500">
                                <b className="text-dark">Você paga apenas 50% do valor da parcela até contemplar. </b>
                                Depois, o valor que foi reduzido será diluído e somado nas parcelas restantes.
                                vantagens da <br /> <br />
                                <b className="text-dark">É ideal para quem...</b> <br /> <br />
                                ainda paga aluguel e não consegue assumir uma parcela integral, ou para
                                <b className="text-dark"> quem quer juntar dinheiro</b> até recebimento do bem.                                <br /> <br />
                            </span>
                        </div>
                        {/*** ** */}
                    </div>
                    <br /> <br /> <br /> <br />
                </div>
                {/* * Diferenciais do consórcio * */}
                <div className="mob-container flex w-[90%] flex-col mt-[50px]">
                    <h2 className="text-[30px] m-[10px] text-dark">Diferenciais do consórcio</h2>
                    <br />
                    <div className="mob-min-card w-full flex flex-wrap items-center justify-between">
                        <div className="mb-card-m flex flex-col max-w-[250px] ">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <FaUserAlt size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">Consultoria personalizada</h1>
                            <span  className="text-gray-500 mt-[10px]">
                                Juntos, definimos o melhor plano para atingir o seu objetivo.
                            </span>
                        </div>
                        <div className="mb-card-m flex flex-col max-w-[250px]">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiCheck size={30} color='#0d0a13' />
                            </div>
                            <h1 className="mb-card-m text-gray-700 mt-[10px]">Contratação simples e rápida</h1>
                            <span  className="text-gray-500 mt-[10px]">
                                Ao fechar com a gente, assine a proposta digital de onde estiver.
                            </span>
                        </div>
                        <div className="mb-card-m flex flex-col max-w-[250px]">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiCalendarMinus size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">Chances reais desde o 1º mês</h1>
                            <span  className="text-gray-500 mt-[10px]">
                                Após o 1 mês, você já participa das assembleias.
                            </span>
                        </div>
                        <div className="mb-card-m flex flex-col max-w-[250px]">
                            <div className="flex items-center justify-center w-[50px] h-[50px] border border-gray-800 rounded-[100px] ">
                                <BiTrophy size={30} color='#0d0a13' />
                            </div>
                            <h1 className="text-gray-700 mt-[10px]">O momento mais esperado</h1>
                            <span  className="text-gray-500 mt-[10px]">
                                Ao ser contemplado, seu crédito é liberado e você conquista seu objetivo.
                            </span>
                        </div>
                    </div>
                </div>
                {/* * Install appp banner * */}
                <div className="app-cover-install flex w-screen h-[580px] items-center justify-center mt-[80px]">
                    <div className="flex w-[85%] h-[100%]">
                        <div className="flex flex-col justify-center">
                            <h1 className="text-[30px] m-[10px] max-w-[400px] text-white">A menor taxa com parcelas que cabem no bolso</h1>
                            <span className="text-[13px] text-white">A partir de</span>
                            <h1 className="text-[100px] ml-[10px] text-white">0,06%</h1>
                            <span className="text-[13px] text-white">Ao mês</span>
                            <br />
                            <span className="text-[13px] text-white">Baixar o app</span>
                            <br />
                            <div className="flex flex-wrap ">
                                <a href="#" className="mb-card-m flex items-center border border-white rounded-[5px] w-[150px] h-[50px] p-[10px] mr-[15px] " >
                                    <BiLogoGoogle size={25} color='white' />
                                    <div className="flex flex-col ml-[10px] ">
                                        <span className="text-[10px] text-white">Indisponível no</span>
                                        <h1 className="text-[15px] text-white" >Google Play</h1>
                                    </div>
                                </a>
                                <a href="#" className="mb-card-m flex items-center border border-white rounded-[5px] w-[150px] h-[50px] p-[10px] " >
                                    <BiLogoApple size={25} color='white' />
                                    <div className="flex flex-col ml-[10px] ">
                                        <span className="text-[10px] text-white">Indisponível na</span>
                                        <h1 className="text-[15px] text-white" >App Store</h1>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* * more * */}
                <div className="mob-container flex w-[90%] flex-wrap items-center justify-between mt-[80px]">
                    {consertuimDataLabel002.map((ls, key) => (
                        <div key={key} className="mob-min-card flex flex-col w-[80%] border border-transparent hover:border-primary cursor-pointer max-w-[620px] justify-between m-[10px] bg-blue-100 p-[20px] rounded-[15px] ">
                            <div className="card-reverse-1 flex w-full justify-between">
                                <h1 className="text-[16px] max-w-[60%] text-dark" >{ls._title}</h1>
                                <h1 className="text-[16px] text-dark" >{ls._type}</h1>
                            </div>
                            <br />
                            <div className="card-reverse-1 flex w-full justify-between">
                                <span className="max-w-[80%] text-dark" >{ls._description}</span>
                                <img src={ls._img}className="max-w-[250px] ml-[10px] rounded-[15px]" alt={ls._type} />
                            </div>
                            <br />
                            <div className="card-reverse-1 flex w-full justify-between">
                                <span></span>
                                <h1 className="text-[17px] max-w-[90%] text-dark" >Tudo no Phone Plans</h1>
                            </div>
                        </div>
                    ))}                    
                </div>
                {/* * faça sua simulação * */}
                <div className="car-reverse-2 flex w-[90%] items-center justify-center mt-[80px]">
                    <div className="flex flex-col w-[100%] m-[10px] h-[100%] justify-center">
                        <h2 className="text-[30px] text-dark" >Faça sua simulação</h2>
                        <br />
                        <span className="max-w-[70%]" >
                            Simule agora e encontre o consórcio ideal para você. Explore os 
                            planos pelo valor do bem que deseja ou pelas parcelas que cabem no seu orçamento.
                        </span>
                        <br />
                        <div className="car-reverse-3 flex items-center ">
                            <Link className="bg-primary text-white rounded-[5px] p-[10px] mr-[10px] " >Consórcio de Smartphone</Link>
                            <Link className="border border-primary text-primary rounded-[5px] p-[10px] " >Consórcio de Notebook</Link>
                        </div>
                    </div>
                    <div className="flex items-center w-[100%] m-[10px] h-[400px] rounded-[10px]  justify-center bg-gray-300">Image...</div>
                    
                </div>
                {/* * Tudo que você precisa saber sobre consórcio * */}
                <div className="mob-container flex w-[90%] flex-wrap items-center justify-between mt-[80px] ">
                    <div className="mob-min-card flex flex-col w-[90%] max-w-[575px] m-[10px] h-[400px]">
                        <div className="w-full flex justify-center items-center h-[400px] rounded-[15px] bg-gray-200 ">
                            <span className="text-gray-500 text-[20px]">Video indisponível</span>
                        </div>
                    </div>
                    <div className="flex flex-col w-[90%] justify-center max-w-[575px] m-[10px] h-[300px]">
                        <h2 className="mt-[20px] text-[40px] text-dark" >Tudo que você precisa saber sobre consórcio</h2>
                        <span className="text-gray-500" >
                            Conheça alguns dos contemplados do Consórcio Phone Plan e saiba como eles conquistaram seus 
                            maiores sonhos. Se você está pensando em investir no seu futuro, este vídeo é para você!
                        </span>
                    </div>
                </div>
                {/* * Videos de gente comteplados * */}
                <div className="flex w-[90%] flex-wrap items-center mt-[50px]">
                    <div className="flex justify-center items-center m-[10px] w-full max-w-[300px] h-[150px] bg-gray-200 rounded-[15px] ">
                        <span className="text-gray-500 text-[20px]">Video indisponível</span>
                    </div>
                    <div className="flex justify-center items-center m-[10px] w-full max-w-[300px] h-[150px] bg-gray-200 rounded-[15px] ">
                        <span className="text-gray-500 text-[20px]">Video indisponível</span>
                    </div>
                    <div className="flex justify-center items-center m-[10px] w-full max-w-[300px] h-[150px] bg-gray-200 rounded-[15px] ">
                        <span className="text-gray-500 text-[20px]">Video indisponível</span>
                    </div>
                    <div className="flex justify-center items-center m-[10px] w-full max-w-[300px] h-[150px] bg-gray-200 rounded-[15px] ">
                        <span className="text-gray-500 text-[20px]">Video indisponível</span>
                    </div>                
                </div>
                {/* * FAQ * */}
                <div className="flex w-[90%] flex-col mt-[100px]">
                    <br />
                    <h2 className="text-[30px] text-dark" >Tire suas dúvidas sobre o Consórcio Porto Bank</h2>
                    <br />
                    {consertuimFAQ.map((ls, key)=>(
                        <div onClick={()=> handleHdes(key)} id={key} key={key}
                            className="flex flex-col w-full  h-[50px] overflow-hidden border-t border-gray-300 cursor-pointer faq-out">
                            <div className="flex items-center justify-between w-full min-h-[50px] ">
                                <h1>{ls._tytle}</h1>
                                <BiChevronDown size={30} color='#4c00ff' />
                            </div>
                            <h2 className="text-gray-500 mb-[10px] max-w-[90%] " >{ls._description}</h2>
                        </div>
                    ))}
                </div>
                {/* * ==== * */}
            </div> 
            <br /> <br />
            <FooterComponent />
        </>
    );
}