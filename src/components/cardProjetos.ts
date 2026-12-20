import type { Projeto } from "../data/projetos";
export function criarCardProjeto(projeto: Projeto): HTMLElement
{
    const card = document.createElement('article')
    card.className = 'border border-gray-800 rounded-lg p-6 hover:border-cyan-400 transition'

const tags = projeto.tecnologias
.map((t) => `<span class="text-xs bg-gray-800 rounded px-2 py-1">${t}</span>`)
    .join('')

    card.innerHTML = `
    <h3 class="text-xl font-bold">${projeto.titulo}</h3>
    <p class="mt-2 text-gray-400">${projeto.descricao}</p>
    <div class="mt-4 flex flex-wrap gap-2">${tags}</div>
    <a href="${projeto.link}" target="_blank" rel="noopener"
    class="mt-4 inline-block text-cyan-400">Ver projeto →</a>
    `
  return card


}