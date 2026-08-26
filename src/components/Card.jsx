import styles from "./Card.module.css";

export function Card({ image, title, description, price }) {
    
    return (
        <>
        <div className={styles.card}>
            <img className={styles.img} src={image} alt="" />
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>{description}</p>
            <h3 className={styles.price}>{price}</h3>
            <button className={styles.orderBtn}>Pedir</button>
        </div>
        </>
    )
}