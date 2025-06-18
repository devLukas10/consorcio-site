import React, { useState } from 'react';
import HomeHeader from '../../components/Layout/Header/Home-header';
import FooterComponent from '../../components/Layout/Footer/Footer-component';
import { BiLogoGoogle } from 'react-icons/bi';

const SigIn = () => {
    const [isLogin, setIsLogin] = useState(true);
    const LoginForms = () => {
        return (
            <form className="flex flex-col items-center max-w-[400px] w-[80%] border rounded-[5px] p-[20px]">
                <h1 className="text-[25px] self-start " >Log in</h1>
                <span className="self-start text-gray-500 mt-[30px] mb-[5px] " >E-mail</span>
                <input type="email"
                    className="p-[10px] w-full border rounded-[5px]"
                    placeholder= "exemple: john@gmail.com"
                />
                <span className="self-start text-gray-500 mt-[10px] mb-[5px] " >Password</span>
                <input type="password"
                    className="p-[10px] w-full border rounded-[5px]"
                    placeholder= "*** *** ***"
                />
                <button className="w-full rounded-[5px] p-[10px] bg-blue-500 text-white mt-[20px] " >
                    Log in
                </button>
                <span className="m-[10px]" >or</span>
                <button className="w-full flex items-center justify-center rounded-[5px] p-[10px] border mt-[10px] " >
                    <BiLogoGoogle size={20} /> Google
                </button>
                <br /> <br />
                <button type="button" onClick={()=> setIsLogin(false) } >
                    Still have an accounts? <b className="text-blue-500" >Sign up here</b>
                </button>
            </form>
        );
    }
    const SignupForm = () => {
        return(
            <form className="flex flex-col items-center max-w-[400px] w-[80%] border rounded-[5px] p-[20px] " >
                <h1 className="text-[25px] self-start " >Sign up</h1>
                <span className="self-start text-gray-500 mt-[30px] mb-[5px] " >E-mail</span>
                <input type="email"
                    className="p-[10px] w-full border rounded-[5px]"
                    placeholder= "exemple: john@gmail.com"
                />
                <span className="self-start text-gray-500 mt-[10px] mb-[5px] " >Create password</span>
                <input type="password"
                    className="p-[10px] w-full border rounded-[5px]"
                    placeholder= "*** *** ***"
                />
                <span className="self-start text-gray-500 mt-[10px] mb-[5px] " >Confirm password</span>
                <input type="password"
                    className="p-[10px] w-full border rounded-[5px]"
                    placeholder= "*** *** ***"
                />
                <button className="w-full rounded-[5px] p-[10px] bg-blue-500 text-white mt-[20px] " >
                    Sign up
                </button>
                <span className="m-[10px]" >or</span>
                <button className="w-full flex items-center justify-center rounded-[5px] p-[10px] border mt-[10px] " >
                    <BiLogoGoogle size={20} /> Google
                </button>
                <br /> <br />
                <button type="button" onClick={()=> setIsLogin(true) }>
                    Already have an account? <b className="text-blue-500" >Log in here</b>
                </button>
            </form>
        );
    }
    return (
        <>
            <HomeHeader />
            <div className="flex flex-col items-center justify-center w-full h-[700px] ">
                {isLogin ? LoginForms() : SignupForm() }
            </div>
            <FooterComponent />
        </>
    );
}


export default SigIn;