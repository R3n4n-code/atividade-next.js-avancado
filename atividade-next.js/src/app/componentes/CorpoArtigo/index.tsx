import { Artigos } from "@/Types/types"
import styles from "./Artigo.module.css"
import Link from "next/link";



type Props = {
    artigos: Artigos
}

const Card = ({ artigos }: Props) => {
    const { id, autor, titulo, dataPublicacao,conteudo, imagem, slug } = artigos
    return (
        
       <main className={styles.container}>

    

    <div className={styles.infoAutor}>
        <img
            className={styles.fotoAutor}
            src={imagem}
            alt={autor}
        />
     
        <div className={styles.dadosAutor}>
            <span className={styles.autor}>{autor}</span>
            <span className={styles.data}>{dataPublicacao}</span>
        </div>
        <h2 className={styles.titulo}>{titulo}</h2>
    </div>

    <p className={styles.conteudo}>
        {conteudo}
    </p>
    <Link className={styles.Link} href={`/artigos/${slug}`}> <p>ler mais</p> </Link>
</main>
    )
}

export default Card