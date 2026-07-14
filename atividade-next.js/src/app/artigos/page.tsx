import Grid from "../componentes/Grid"
import { Artigos } from "@/Types/types"
import { Metadata } from "next";
import { Get } from "../api/artigos/ArtigosAPI";

export const metadata: Metadata = {
  title: "Listagem de Artigos",
  description: "Veja todos os artigos publicados no NexaBlog.",
}
export const dynamic = "force-static";

const Listagem = async () => {
    
   const dados: Artigos[] = await Get(); 
    
    return (
        <div>
            <Grid dados={dados}/>
        </div>
    )
}

export default Listagem