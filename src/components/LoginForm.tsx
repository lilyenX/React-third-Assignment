import {  useState } from "react";
import classes from "./LoginForm.module.css";
import UserIcon from "./UserIcon";
import MailIcon from "./MailIcon";
import {  useAppContext } from "../context/AppContext";
import React from "react";

const LoginForm = () => {
//   const [inputNameValue, setInputNameValue] = useState("");
//   const [inputEmailValue, setInputEmailValue] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
    })
    
  const {handleSignIn,errors}=useAppContext()

    //  const onChangeName=(e: React.ChangeEvent<HTMLInputElement>)=>{
    //     setInputNameValue(e.target.value)
    //  }
    //  const onChangEmail=(e: React.ChangeEvent<HTMLInputElement>)=>{
    //     setInputEmailValue(e.target.value)
    //  }
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSignIn(formData)
    // if (inputNameValue.trim() === "" || inputEmailValue.trim() === "") {
    //   return;
    // }

    // // console.log(inputEmailValue,
    // //     inputEmailValue
    // // )
    // // return

    // handleSignIn({
    //   name: inputNameValue,
    //   email: inputEmailValue,
    // });
  };

  return (
    <form noValidate onSubmit={handleSubmit}
    className={classes.loginForm}>
        {/* <div className={classes.loginformSection}> */}
        <div className={classes.formInner}>
            <label className={classes.fieldGroup}>
            <span className={classes.fieldLabel}>
                <UserIcon />
                Username
            </span>
            <input
                value={formData.name}
                onChange={(e)=>setFormData({...formData, name: e.target.value})}
                className={classes.fieldControl}
                type="text"
                name="userName"
                placeholder="Enter your username"
            />
            </label>
            
            {errors?.name && <div className={classes.error}><span>{errors.name}</span></div>}

            <label className={classes.fieldGroup}>
            <span className={classes.fieldLabel}>
                <MailIcon />
                Email
            </span>
            <input
                name="email"
                value={formData.email}
                onChange={(e)=>setFormData({...formData, email: e.target.value})}
                className={classes.fieldControl}
                type="text"
                placeholder="Enter your email"
            />
            </label>

            {errors?.email && <div className={classes.error}><span>{errors.email}</span></div>}

            <button type="submit"  className={classes.signInBtn}>
            Sign In
            </button>
        </div>
        {/* </div> */}
    </form>

    
    );

}
export default LoginForm;
