import styles from "./Menu.module.css";
import { Card } from "../components/Card.jsx";
import { Header } from "../components/Header.jsx";
import { Footer } from "../components/Footer.jsx";

export function Menu() {
    
    return (
        <>
        <Header />
        <Card 
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqN-0br0G54tZ0Q1-0_qfTG34npTa-QwDH3-RvtggUGiIXIoB95Otpov4&s=10"
            title="Café puro"
            description=" xícara 200ml"
            price="R$6,00"
            ></Card>
        <Footer />
        </>
    )
}