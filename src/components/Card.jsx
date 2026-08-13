import styles from "./Card.module.css";

export function Card({ title, description, price, image }) {
    
    return (
        <>
        <div className={styles.card}>
            <img src={image} alt="" />
            <h1>{title}</h1>
            <p>{description}</p>
            <h3>{price}</h3>
            <button>Order</button>
        </div>
        </>
    )
}