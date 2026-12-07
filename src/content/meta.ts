// Imagens de compartilhamento. Ficam em public/ para sair com o nome exato na raiz
// (/opengraph-image.jpg), já que dentro de um route group o Next acrescenta um sufixo ao arquivo.
// O ?v= muda quando a imagem muda, para WhatsApp e LinkedIn não mostrarem a versão antiga em cache.
export const imagemOg = { url: "/opengraph-image.jpg?v=2", width: 1200, height: 630, type: "image/jpeg", alt: "Ideraldo Rui" };
export const imagemTwitter = { url: "/twitter-image.jpg?v=2", width: 1200, height: 630, type: "image/jpeg", alt: "Ideraldo Rui" };
