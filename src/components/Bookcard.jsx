import { useState } from "react"

import styles from "./bookcard.module.css"



function Bookcard({data ,handlelikedlist}) {
    const {title ,author, image, language, pages}= data;
 const[like,setlike]=useState(false);
 

 const likehandler =()=>{
    handlelikedlist(data,like);
    setlike((like)=>!like);
 }
 
    return (
    <div className={styles.card}>
        <img src={image} alt={title} />
        <div className={styles.info}>
            <h3>{title}</h3>
            <p>{author}</p>
            <div>
                <span>{language}</span>
                <span>{pages}pages</span>
            </div>
        </div>
        <button onClick={likehandler} style={ {background_color :  like ? "red" : "#e0e0e0"}}>like</button>
    </div>
  )
}

export default Bookcard;

