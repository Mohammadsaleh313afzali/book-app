import styles from "./Sidecard.module.css"

function Sidecard({data :{image, title}}) {
  return (
    <div className={styles.card}>
        <img src={image} alt={title} />
        <p>{title}</p>
    </div>
  )
}

export default Sidecard