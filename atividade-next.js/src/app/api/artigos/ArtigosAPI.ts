import artigos from "@/app/data/artigos.json";

const API = "https://crudcrud.com/api/34a96bacc4d943778c5fe0eec6491a25/artigos";

async function enviarDados() {
  for (const artigo of artigos) {
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(artigo),
    });
  }
}

export async function Get() {
  let resposta = await fetch(API);
  let artigosExistentes = await resposta.json();

  if (artigosExistentes.length === 0) {
    await enviarDados();

    // Busca novamente os artigos depois de cadastrar
    resposta = await fetch(API);
    artigosExistentes = await resposta.json();
  }

  return artigosExistentes;
}