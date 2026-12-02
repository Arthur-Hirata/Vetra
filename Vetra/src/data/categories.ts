export interface Category {
  id: number
  name: string
  slug: string
  categoryDesc : string
  categoryImageUrl : string
}

export const categories: Category[] = [
  { id: 1, name: "Eletrônicos", slug: "eletronicos", categoryDesc :"Encontre celulares, computadores, acessórios e tudo o que você precisa em tecnologia.", categoryImageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPlMWLbgHlwQSgtRQpS_zIdQ0r0urqPLd-SHgGlTCkq-391mT9FmRkPcIq&s=10"},
  { id: 2, name: "Moda e vestuário", slug: "moda", categoryDesc: "ncontre roupas, calçados e acessórios para todos os estilos e ocasiões.", categoryImageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7P6RjmYX0x8N4mJ8BIl2m-k_-x9nar56aTvGFhhUxxA&s=10"},
  { id: 3, name: "Esportes e lazer", slug: "esportes", categoryDesc:"Descubra móveis, itens decorativos e tudo para deixar seu ambiente do seu jeito.", categoryImageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRh07smjO1n0dpMb8wwgSXqAgUuhF2Kk6eAmMd3-J63onmSVs1XDHBurk&s=10" },
  { id: 4, name: "Casa e decoração", slug: "casa", categoryDesc:"Confira equipamentos, acessórios e artigos para suas atividades favoritas.",categoryImageUrl : "https://moveiseeletrofriburgo.vteximg.com.br/arquivos/ids/197051-1000-1000/Modulado---591-fundo-branco.jpg?v=639180464394970000" },
]

export const homeCategories = categories.slice(0,4)