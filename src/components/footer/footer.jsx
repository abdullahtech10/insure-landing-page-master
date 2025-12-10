 function Footer(){
    return(
        <div>
            <footer className="bg-gray-50 px-[6%] py-[4%] bg-[url('/assets/images/bg-pattern-footer-desktop.svg')] bg-no-repeat bg-top-left">
                <section className="flex justify-between items-center border-b border-gray-700 pb-4 max-sm:flex-col max-sm:gap-5 max-sm:py-6 ">
                    <div>
                        <img src="/assets/images/logo.svg" alt="" />
                    </div>
                    <div className="flex gap-3">
                        <img src="/assets/images/icon-facebook.svg" alt="" />
                        <img src="/assets/images/icon-twitter.svg" alt="" />
                        <img src="/assets/images/icon-pinterest.svg" alt="" />
                        <img src="/assets/images/icon-instagram.svg" alt="" />
                    </div>
                </section>

                <section className="flex justify-between items-start mt-5 uppercase max-sm:flex-col max-sm:text-center max-sm:items-center gap-5">
                    <div className="font-medium text-blue-950">   
                        <p className="text-gray-700 mb-4">Our company</p>
                        <p>How we work</p>
                        <p> Why Insure?</p>
                        <p>View plans</p>
                        <p> Reviews</p>
                    </div>

                    <div className="font-medium text-blue-950">
                        <p className="text-gray-700 mb-4">Help me</p>
                        <p> FAQ</p>
                        <p> Terms of use</p>
                        <p> Privacy policy</p>
                        <p>  Cookies</p>
                    </div>

                    <div className="font-medium text-blue-950">
                        <p className="text-gray-700 mb-4"> Contact</p>
                        <p>Sales</p>
                        <p> Support</p>
                        <p> Live chat</p>
                    </div>

                    <div className="font-medium text-blue-950">
                        <p className="text-gray-700 mb-4">Others</p>
                        <p>Careers</p>
                        <p> Press</p>
                        <p>Licenses</p>
                    </div>
                </section>
            </footer>
              

        </div>
    )
 }
 export default Footer