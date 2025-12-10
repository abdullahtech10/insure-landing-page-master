import { useState } from "react"
import { Link } from "react-router-dom"
function Header(){
    const [open, setopen] = useState(false)
    return(
        <div>
            <nav 
            className="flex justify-between items-center px-[6%] py-4">
                <div>
                    <img src="/assets/images/logo.svg" alt="" />
                </div>
                <div 
                className={`flex gap-4 uppercase items-center max-sm:flex-col max-sm:fixed max-sm:top-0 max-sm:min-h-screen max-sm:w-full max-sm:bg-gray-950 max-sm:z-40  max-sm:mt-16 max-sm:pt-10 max-sm:gap-10 max-sm:px-6 max-sm:transition-all duration-1000 ease-in-out bg-[url('/assets/images/bg-pattern-mobile-nav.svg')] bg-no-repeat bg-bottom
                ${open ? 'max-sm:left-0' : 'max-sm:-left-full' }`}>
                    <Link 
                    className="text-gray-700 cursor-pointer font-medium max-sm:text-gray-50  max-sm:text-[20px]"
                    onClick={() => setopen(false)}>How we work</Link>
                    <Link 
                    className="text-gray-700 cursor-pointer font-medium max-sm:text-gray-50 max-sm:text-[20px] "
                    onClick={() => setopen(false)}>Blog</Link>
                    <Link 
                    className="text-gray-700 cursor-pointer font-medium max-sm:text-gray-50  max-sm:text-[20px]"
                    onClick={() => setopen(false)}>Account</Link>
                    <button 
                    className="border-2 border-blue-950 px-4 py-0.5 uppercase text-blue-950 text-[15px] font-medium max-sm:text-gray-50 max-sm:text-[20px] max-sm:w-full max-sm:border-gray-50 max-sm:py-2 "
                    onClick={() => setopen(false)}>View Plans</button>
                </div>

                <button 
                className="hidden max-sm:block"
                onClick={() => setopen(prev => !prev)}
                >
                    {open ? <img src="/assets/images/icon-close.svg" alt="" /> :  <img src="/assets/images/icon-hamburger.svg" alt="" /> }
                    
                    
                </button>
            </nav>

        </div>
    )
}

export default Header