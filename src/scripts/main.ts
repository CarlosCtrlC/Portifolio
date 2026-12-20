import '../styles/styles.css'
import { Projeto, projetos } from '../data/projetos'
import { criarCardProjeto } from '../components/cardProjetos'
import { iniciarCena } from '../three/cena'

const canvas = document.querySelector<HTMLCanvasElement>('#fundo')

if (canvas) {
  iniciarCena(canvas)
}

const lista = document.querySelector<HTMLDivElement>('#lista projetos')

if (lista) {
 projetos.forEach((projeto) => {
    lista.appendChild(criarCardProjeto(projeto))
})
}