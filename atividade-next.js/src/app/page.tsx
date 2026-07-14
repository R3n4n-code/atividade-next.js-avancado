import styles from "./home.module.css"
import artigos from "@/app/data/artigos.json";
export default function Home() {
   

return (
    <div>
      <h1 className={styles.titulo1}>Seja Bem-Vindo!</h1>
      <p className={styles.p}> Um espaço dedicado ao compartilhamento de conhecimento, novidades
         e dicas sobre tecnologia, programação e desenvolvimento web. Aqui você encontrará artigos atualizados, conteúdos
         educativos e informações que ajudam estudantes e profissionais a expandirem seus conhecimentos e acompanharem as tendências do mundo da tecnologia.
      </p>
      
    </div>
  );
}
