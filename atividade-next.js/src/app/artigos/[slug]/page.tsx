import { notFound } from "next/navigation";
import { Artigos } from "@/Types/types";
import Link from "next/link";
import { Get } from "@/app/api/artigos/ArtigosAPI";
import styles from "./DetalheArtigo.module.css"
type Props = {
  params: Promise<{
    slug: string
  }>
}
export const dynamic = "force-static";


export async function generateStaticParams() {
  return [
    { slug: "como-aprender-react-de-forma-eficiente" },
    { slug: "os-beneficios-do-typescript-em-projetos-web" },
    { slug: "introducao-ao-next-js" },
    { slug: "dicas-para-escrever-um-bom-readme" },
    { slug: "entendendo-o-consumo-de-apis-com-fetch" },
    { slug: "boas-praticas-na-organizacao-de-projetos-react" },
  ];
}

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params
  

  const dados: Artigos[] = await Get();

  const artigo = dados.find((dado) => dado.slug === slug);

  if (!artigo)
    return;


  return {
    title: artigo.titulo,
    description: artigo.conteudo.substring(0, 60)
  }
}
const DetalheArtigo = async ({ params }: Props) => {
  const { slug } = await params

  const dados: Artigos[] = await Get();

  const artigo = dados.find((dado) => dado.slug === slug);

  if (!artigo) {
    notFound();
  }

  return (
    <main className={styles.container}>

      
      <div className={styles.InfoAutor}>
        <img src={artigo.imagem} alt={artigo.autor} className={styles.fotoAutor} />
        
        <div className={styles.AutorDetalhes}>
        
        <span>{artigo.autor}</span>
        <span>{artigo.dataPublicacao}</span>
        </div>
      </div>
      
      <h1>{artigo.titulo}</h1>
      
      <p className={styles.conteudo}>{artigo.conteudo}</p>
    <div className={styles.LinkDiv}>
    <Link className={styles.Link} href="/artigos" >Voltar</Link>
    </div>
    </main>
  );
}
export default DetalheArtigo