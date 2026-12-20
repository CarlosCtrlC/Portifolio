export interface Projeto {
    titulo: string
    descricao: string
    tecnologias: string[]
    link: string
}

export const projetos: Projeto[] = [
    {
        titulo: 'Projeto Exemplo',
        descricao: "Esse projeto serve para ser meu portifolio online. exclusivamente para empresas e recrutadores.",
        tecnologias: ['TypeScript', 'Tailwind'],
        link: 'https://github.com/CarlosCtrlC'
    },
]