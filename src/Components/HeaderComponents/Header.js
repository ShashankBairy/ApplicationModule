import "./header.css"

import { useState } from "react"

import sc_logo from "../../assets/sc_logo.png"
// import Inputbox from "../../Widgets/Inputbox/InputBox"
import HeaderEmpDetails from "./HeaderEmpDetails";

const headersearchicon = (
            <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.5677 12.1003L12.567 12.0996L9.33601 8.8538C10.0024 8.00027 10.4033 6.92366 10.4033 5.75913C10.4033 2.9555 8.12229 0.67453 5.31875 0.67453C2.51522 0.67453 0.234253 2.9555 0.234253 5.75903C0.234253 8.55767 2.51522 10.8385 5.31875 10.8385C6.43346 10.8385 7.46037 10.4769 8.298 9.86481L11.5441 13.1158L11.5445 13.1162C11.6796 13.2566 11.8675 13.3255 12.0584 13.3255C12.482 13.3255 12.7658 13.0017 12.7658 12.6031C12.7658 12.4063 12.6964 12.2343 12.5677 12.1003ZM1.26625 5.75903C1.26625 3.52411 3.08373 1.70653 5.31875 1.70653C7.55368 1.70653 9.36627 3.52401 9.36627 5.75903C9.36627 7.98906 7.55368 9.80654 5.31875 9.80654C3.08373 9.80654 1.26625 7.98906 1.26625 5.75903Z" fill="#A1A5B0" stroke="#A1A5B0" stroke-width="0.101865"/>
</svg>
);

const bellicon = (
    <svg width="25" height="26" viewBox="0 0 25 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 17.4791H9.63539H15.1979H19.8333L18.5308 16.1766C18.1775 15.8234 17.9791 15.3443 17.9791 14.8448V11.9166C17.9791 9.4947 16.4312 7.43428 14.2708 6.67068V6.35416C14.2708 5.33013 13.4406 4.5 12.4166 4.5C11.3926 4.5 10.5625 5.33013 10.5625 6.35416V6.67068C8.40202 7.43428 6.85416 9.4947 6.85416 11.9166V14.8448C6.85416 15.3443 6.65571 15.8234 6.30248 16.1766L5 17.4791Z" fill="white"/>
<path d="M15.1979 17.4791H19.8333L18.5308 16.1766C18.1775 15.8234 17.9791 15.3443 17.9791 14.8448V11.9166C17.9791 9.4947 16.4312 7.43428 14.2708 6.67068V6.35416C14.2708 5.33013 13.4406 4.5 12.4166 4.5C11.3926 4.5 10.5625 5.33013 10.5625 6.35416V6.67068C8.40202 7.43428 6.85416 9.4947 6.85416 11.9166V14.8448C6.85416 15.3443 6.65571 15.8234 6.30248 16.1766L5 17.4791H9.63539M15.1979 17.4791V18.4062C15.1979 19.9422 13.9527 21.1874 12.4166 21.1874C10.8806 21.1874 9.63539 19.9422 9.63539 18.4062V17.4791M15.1979 17.4791H9.63539" stroke="#3F3F46" stroke-width="1.06799" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

)


const Header = () =>{

    return(
        <>
        <div className="header_logo_search_box">
           <div className="sc_img">
             <figure className="mb-0">
                <img src={sc_logo}/>
             </figure>
           </div>
           <div className="header_search_box">
                <div className="header_search_icon">
                    {headersearchicon}
                </div>
               <input placeholder="Ask for anything"/>
           </div>
        </div>
        <div className="header_notifs_emp_details">
            {bellicon}
            <HeaderEmpDetails/>
        </div>
        </>
    )
}

export default Header;