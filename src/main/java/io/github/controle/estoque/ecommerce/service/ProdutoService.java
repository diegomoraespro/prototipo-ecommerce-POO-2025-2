package io.github.controle.estoque.ecommerce.service;

import io.github.controle.estoque.ecommerce.model.Produto;
import io.github.controle.estoque.ecommerce.repository.ProdutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service // Indica ao Spring que esta classe contém a lógica de negócio
public class ProdutoService {

    @Autowired
    private ProdutoRepository produtoRepository;

    // 1. LISTAR PRODUTOS (Equivalente ao GET)
    public List<Produto> listar() {
        return produtoRepository.findAll();
    }

    // 2. ADICIONAR PRODUTO (Equivalente ao POST)
    public Produto adicionar(Produto produto) {
        // Aqui você pode colocar regras antes de salvar
        // Exemplo: if (produto.getPreco() < 0) throw new RuntimeException("Preço inválido");

        return produtoRepository.save(produto);
    }

    // 3. REMOVER PRODUTO (Equivalente ao DELETE)
    public void remover(Long id) {
        // Verifica se existe antes de tentar apagar (opcional, mas recomendado)
        if (produtoRepository.existsById(id)) {
            produtoRepository.deleteById(id);
        } else {
            // Pode lançar erro ou apenas ignorar
            System.out.println("Produto não encontrado para exclusão: " + id);
        }
    }
}