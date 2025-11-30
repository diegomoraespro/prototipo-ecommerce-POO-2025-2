package io.github.controle.estoque.ecommerce.controller;

import io.github.controle.estoque.ecommerce.model.Produto;
import io.github.controle.estoque.ecommerce.service.ProdutoService; // Importa o Service
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*")
public class ProdutoController {

    @Autowired
    private ProdutoService produtoService; // Injetamos o Service, não mais o Repository direto

    @GetMapping
    public List<Produto> listar() {
        return produtoService.listar();
    }

    @PostMapping
    public Produto adicionar(@RequestBody Produto produto) {
        return produtoService.adicionar(produto);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        produtoService.remover(id);
    }
}