
import { useState } from 'react'


import { books as bookdata} from '../constants/mockData'
import Bookcard from './Bookcard'
import Sidecard from './Sidecard';
import Searchbox from './Searchbox';


import styles from "./Books.module.css"


function Books() {
    const[books,setBooks]=useState(bookdata)
    const[liked,setliked]=useState([]);
    const[search,setsearch]=useState([]);

    const handlelikedlist =(book,stutus)=>{
       if (stutus){
        const newlikedlist = liked.filter((i)=>i.id !== book.id);
        setliked(newlikedlist);
       }else{
        setliked((liked)=>[...liked,book]);
       }
    };

const searchhandler =()=>{
    if(search){
        const newBooks =bookdata.filter((book)=> book.title.toLocaleLowerCase().includes(search));
        setBooks(newBooks);

    }else{
        setBooks(bookdata);
    }
}

  return (
    <>
    <Searchbox search={search} setsearch={setsearch} searchhandler={searchhandler}/>
    <div className={styles.container}>
        <div>{books.map(book=>(
            <Bookcard key={book.id} data={book} handlelikedlist={handlelikedlist}/>
          ))}</div>
            {!!liked.length && <div className={styles.favorite}>
                <h4>Favorite</h4>
            {liked.map(book=><Sidecard key={book.id} data={book}/>)}\
           </div>}
    </div>
    </>
  )
}

export default Books


