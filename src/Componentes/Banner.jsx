import '../Style/Banner.css';
import FotoBanner from "../Fotos/Venha para nossa loja .png";

export default function Banner() {
    return (
        <>
        <div class="banner" onclick="location.href='contato.html'" >
            <img src={FotoBanner} alt="" class= "banner_venha" />
        </div >
        </>
    );

}