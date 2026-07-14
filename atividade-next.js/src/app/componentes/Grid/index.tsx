import { Artigos } from "@/Types/types"
import Card from "../CorpoArtigo"
import styles from "./Grid.module.css"


type Props = {
    dados: Artigos[]
}

const Grid = ({ dados }: Props) => {
    return (
        <section>
            {dados.map(artigo => <Card key={artigo.id} artigos={artigo} />)}
        </section>
    )
}

export default Grid