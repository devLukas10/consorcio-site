import * as React from 'react';
import BackHeader from '../../components/Layout/Header/Back-header';

export default function CryptoDeposit() {
    return (
        <>
            <BackHeader title={''} />
            <br /> <br />  <br />
            {/*    */}
            <div className="flex w-full flex-col items-center ">
                {/*** * */}
                <div className="w-[90%] mt-[15px] p-[10px] bg-white rounded-[10px]">
                    <h2>ROBOTQT</h2> <br />
                    <div className="flex w-full items-center flex-col">
                        <div className="flex items-center">
                            <div className="w-[40px] h-[40px] bg-gray-300 rounded-[50px] mr-[10px] "></div>
                            <h1>USDT/TRC20</h1>
                        </div>
                        <div className="w-[200px] h-[200px] bg-gray-300 rounded-[10px] m-[10px] p-[10px] border"></div>
                        <h1>Endereço</h1>
                        <div className="flex items-center justify-between w-full h-[50px] bg-gray-200 rounded-[15px] m-[10px] p-[10px] border ">
                            <input type="text" value='Tx8655***' />
                            <button className="bg-black rounded-[50px] p-[2px] text-white w-[70px] text-center ">Copiar</button>
                        </div>
                        <button className="bg-black rounded-[50px] p-[12px] text-white w-full text-center ">Recarga concluída</button>
                    </div>
                </div>
                {/*** * */}
                <div className="w-[90%] mt-[15px] p-[10px] bg-white rounded-[10px]">
                    <span className="text-[14px] text-gray-700">
                        1. Copie o endereço superioir ou digitalize o código QR e selecione TRON(TRC20)
                        Rede armazenada Valor USDT <br />
                        2. Não armazene outros ativos não TRON(TRC20) USDT. Os fundos chegarão em sua conta 
                        cerca de 1 à 3 minutos, após o valor armazenado. <br />
                        3. Se demorar mais de 5 minutos, atualiza a página ou entre em contato imediatamente com 
                        o atendimento ao cliente
                    </span>
                </div>
                <br /> <br />
            </div>
        
        </>
    );
}