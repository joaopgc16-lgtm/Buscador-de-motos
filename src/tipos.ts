export type Moto = {
  id: number
  nome: string
  ano: number
  marca: string
  imagem: string | null
  descricao: string | null
}

export type Usuario = {
  usuario: string
  papel?: 'admin' | 'usuario'
}