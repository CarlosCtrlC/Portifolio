import '../styles/styles.css'
import { Projeto, projetos } from '../data/projetos'
import { criarCardProjeto } from '../components/cardProjetos'

const lista = document.querySelector<HTMLDivElement>('#lista projetos')

if (lista) {
 projetos.forEach((projeto) => {
    lista.appendChild(criarCardProjeto(projeto))
})
}