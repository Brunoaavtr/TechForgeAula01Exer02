import * as fs from 'fs';
type Categoria = {

}
type SubCategoria = {

}
type ProdutoEstoque = {

}

type ListaProdutosSimplesAtivos = {
    nome: string,
    valor: number,
    quantidade: number
}
const produtoDoJson: string = fs.readFileSynic('../../src/aula06/estoque.json', 'utf-8');
const arrayDeProdutos: ProdutoEstoque[] = JSON.parse(produtoDoJson);

const listaProdutosSimplesAtivos: ListaProdutosSimplesAtivos[] = arrayDeProdutos
.filter((produto:ProdutoEstoque) => produto.ativo)
    .filter((produto:ProdutoEstoque) => produto.ativo)
    .map(
        (produto: ProdutoEstoque) => {
            return{
                nome: produto.nome,
                valor: produto.preco,
                quantidade: produto.quantidade
            }
        }
    )

console.log(listaProdutosSimplesAtivos);