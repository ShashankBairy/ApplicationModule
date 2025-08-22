import "./headerempdetails.css"

import downarrow from "../../assets/downarrow"
import profileimg from "../../assets/profileimg.png"

const HeaderEmpDetails = () =>{
    return(
        <div className="header_emp_details">
           <figure className="mb-0">
            <img className="emp_profile_img" src={profileimg}/>
           </figure>
           <div className="emp_details">
              <p className="emp_name mb-0">Shashank Bairy</p>
              <p className="emp_role mb-0">Junior Developer</p>
           </div>
           {downarrow}
        </div>
    )
}

export default HeaderEmpDetails;