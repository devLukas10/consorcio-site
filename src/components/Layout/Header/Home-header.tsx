import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {FaBars, FaTimes} from 'react-icons/fa';
import { AppLogo } from '../../../app/datas';

export default function HomeHeader (props = {ishome:true}){
    const [isOpen, setIsOpen] = useState(true);
    //
    const handleMenuLeft = () => {
        document.getElementById('mob-menu')?.classList.toggle('active');
        if (isOpen) return setIsOpen(false);
        setIsOpen(true);
    }

    //
    return (
        <header className="w-screen fixed top-[0] flex z-5 flex-col items-center bg-white border-b border-gray-200" >
            <main className="flex items-center justify-between w-[95%] h-[70px] desktop-views ">
                <nav className="flex items-center">
                    <Link to="/" className="flex items-center" >
                        <img src={AppLogo} alt="phone plane" className="max-w-[40px] "/>
                        <span className="text-gray-500 text-[15px] ml-[5px] ">phone</span>
                        <b className="text-primary text-[15px] ml-[5px] ">plan</b>
                    </Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] m-[10px] hover:text-primary " >Sobre nós</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] m-[10px] hover:text-primary " >O que é consórcio?</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] m-[10px] hover:text-primary " >Ajuda</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] m-[10px] hover:text-primary " >Contato</Link>
                </nav>
                <nav className="flex items-center">
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] m-[10px] hover:text-primary " >Iniciar sessão</Link>
                    <Link to="/" className="flex w-[100px] items-center justify-center h-[35px] bg-primary text-white p-[10px] m-[10px] rounded-[5px] 
                        border border-primary hover:bg-transparent hover:text-primary">Registrar</Link>
                </nav>
            </main>
            {/* **  header for mobile */}
            <main className="flex items-center justify-between w-[95%] h-[70px] mobils-views">
                <nav className="flex items-center">
                    <button onClick={handleMenuLeft} className="p-[10px] mr-[5px]" >
                        {isOpen ? <FaBars size={25} color='gray' /> : <FaTimes size={25} color='gray' />}                        
                    </button>
                    <Link to="/" className="flex items-center" >
                        <img src={AppLogo} alt="phone plane" className="max-w-[40px] "/>
                        <span className="text-gray-500 text-[15px] ml-[5px] ">phone</span>
                        <b className="text-primary text-[15px] ml-[5px] ">plan</b>
                    </Link>
                </nav>
                <nav>
                    <Link to="/" className="flex w-[100px] items-center justify-center h-[35px] bg-primary text-white p-[10px] m-[10px] rounded-[5px] 
                        border border-primary hover:bg-transparent hover:text-primary">Registrar</Link>
                </nav>
            </main>
            {/* ** site markdown */}
            {props.ishome ? 
                <main className="flex items-center w-full h-[50px] border-t border-gray-200">
                    <Link to="/" className="m-[10px] text-gray-500 " >Home</Link> <small className="text-gray-500" >/</small>
                </main>: <></>
            }
            
            {/* **  menu for mobile */}
            <div className="flex flex-col items-center w-screen h-screen fixed top-[71px] left-[-100%] bg-white
                transition-all duration-200 ease-in mobils-views" id="mob-menu">
                <div className="w-[95%] flex flex-wrap items-center mt-[10px] ">
                    <br />
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] hover:text-primary" >Início</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] hover:text-primary" >Sobre nós</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] hover:text-primary" >O que é consórcio?</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] hover:text-primary" >Ajuda</Link>
                    <Link to="/" className="text-gray-500 p-[10px] text-[15px] hover:text-primary" >Contato</Link>
                    <Link to="/" className="flex w-[150px] items-center justify-center h-[35px] p-[10px] m-[10px] rounded-[5px] 
                        border border-primary text-primary">Iniciar sessão</Link>
                </div>
            </div>
            {/* **  menu for mobile end */}
        </header>

    );
}