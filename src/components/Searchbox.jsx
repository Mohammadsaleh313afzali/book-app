import styles from "./Searchbox.module.css"

function Searchbox({search , setsearch,searchhandler }) {
  return (
    <div className={styles.search}>
        <input type="text" placeholder="search title" value={search} onChange ={(event)=>setsearch(event.target.value.toLocaleLowerCase())}/>
        <button onClick={searchhandler}>search</button>
    </div>
  )
}

export default Searchbox;

