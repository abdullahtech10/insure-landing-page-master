
import Footer from "../components/footer/footer"
import Header from "../components/header/header"

function Home(){
    
    return(
        <div className="container">

          <Header/>

        <div className=" hero-section bg-blue-950 text-gray-50 flex justify-between items-center px-[6%] z-20 relative min-h-[80vh] pt-10 max-sm:flex-col-reverse max-sm:p-0">
            <div className="w-[450px] max-sm:w-full max-sm:px-[6%] max-sm:py-[10%] max-sm:text-center">
                <div className="h-0.5 w-[150px] bg-gray-50 mb-8 max-sm:hidden"></div>
                <h1 className="text-6xl mb-4 max-sm:text-5xl">Humanizing your insurance.</h1>
                <p className="opacity-80">  Get your life insurance coverage easier and faster. We blend our expertise and technology to help you find the plan that’s right for you. Ensure you and your loved ones are protected.</p>
                <button className="border-2 border-gray-50 text-gray-50 px-4 uppercase mt-4 py-0.5 text-[15px]"> View plans</button>
            </div>
            <div>
                <img src="/assets/images/image-intro-desktop.jpg" alt="" className="z-10 mb-[-50px] w-[450px] max-sm:hidden"/>

                <img src="/assets/images/image-intro-mobile.jpg" alt="" className="hidden max-sm:inline-block max-sm:w-screen" />
            </div>
        </div>

        <section className="mt-30 min-h-[60vh] px-[6%] max-sm:mb-20"> 
            <div className="h-0.5 w-[120px] bg-gray-700 mb-8 max-sm:mx-auto"></div>
            <h2 className="text-5xl mb-10 max-sm:text-center max-sm:text-4xl">We’re different</h2>
            <div className="flex justify-start items-center gap-3 max-sm:flex-col max-sm:text-center">
                <div>
                   <img src="/assets/images/icon-snappy-process.svg" alt="" width={'50px'} className="mb-4 mx-auto"/>
                   <h3 className="mb-2 text-blue-950">Snappy Process</h3>
                   <p className="text-gray-700">Our application process can be completed in minutes, not hours. Don’t get stuck filling in tedious forms.</p>
                </div>
                <div>
                    <img src="/assets/images/icon-affordable-prices.svg" alt="" width={'50px'} className="mb-4 mx-auto"/>
                    <h3 className="mb-2 text-blue-950">Affordable Prices</h3>
                    <p className="text-gray-700"> We don’t want you worrying about high monthly costs. Our prices may be low, but we still offer the best coverage possible.</p>
                </div>
                <div>
                    <img src="/assets/images/icon-people-first.svg" alt="" width={'50px'} className="mb-4 mx-auto"/>
                    <h3 className="mb-2 text-bl-950">People First</h3>
                    <p className="text-gray-700">Our plans aren’t full of conditions and clauses to prevent payouts. We make sure you’re covered when you need it.</p>
                </div>
            </div>
        </section>

        <section className="bg-blue-950 mx-[6%] p-8 flex justify-between items-center bg-[url('/assets/images/bg-pattern-how-we-work-desktop.svg')] bg-no-repeat bg-top-right bg-contain mb-15 max-sm:flex-col ">
            <h2 className="text-5xl w-[430px] text-blue-50  max-sm:text-3xl max-sm:w-full max-sm:text-center">Find out more about how we work</h2>
            <button  className="border-2 border-gray-50 text-gray-50 px-4 uppercase mt-4 py-0.5 text-[15px]"> How we work</button>
        </section>


        <Footer/>

 


        </div>
    )
}

export default Home