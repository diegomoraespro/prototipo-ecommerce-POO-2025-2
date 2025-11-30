const API_URL = 'http://localhost:8080/produtos';

class ProdutoService {

    // GET: Busca a lista do Banco
    static async listar() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Erro ao buscar produtos do servidor.');
            }
            return await response.json();
        } catch (error) {
            console.error('Falha na comunicação:', error);
            alert("Não foi possível conectar ao servidor (Backend Java). Verifique se ele está rodando.");
            return [];
        }
    }

    // POST: Envia novo produto para o Banco
    static async adicionar(produto) {
        // IMPORTANTE: Aqui transformamos o objeto simples do JS
        // no formato exato que a classe Produto.java espera (@RequestBody).
        const payload = {
            nomeProduto: produto.nome,  // Java: nomeProduto <--- JS: nome
            preco: produto.preco        // Java: preco       <--- JS: preco
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error('Erro ao salvar no banco.');
            }

            return await response.json();
        } catch (error) {
            console.error('Erro ao salvar:', error);
            alert("Erro ao tentar salvar o produto.");
            throw error; // Repassa o erro para parar a execução
        }
    }

    // DELETE: Remove do Banco pelo ID
    static async remover(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Erro ao deletar produto.');
            }
        } catch (error) {
            console.error('Erro ao deletar:', error);
            alert("Erro ao tentar remover o produto.");
        }
    }
}

// ==========================================
// 2. CAMADA DE INTERFACE (DOM e Eventos)
// ==========================================

const form = document.getElementById('productForm');
const tableBody = document.getElementById('productTableBody');
const emptyMessage = document.getElementById('emptyMessage');

// Inicialização: Carrega a tabela assim que a página abre
document.addEventListener('DOMContentLoaded', atualizarTabela);

// Evento: Botão "Adicionar Produto"
form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Impede o F5 na página

    // Captura os inputs
    const nomeInput = document.getElementById('name');
    const priceInput = document.getElementById('price');

    // Cria objeto temporário
    const novoProduto = {
        nome: nomeInput.value,
        // Converte string para número inteiro (conforme seu Java Long)
        preco: parseInt(priceInput.value)
    };

    try {
        // 1. Envia para o Java
        await ProdutoService.adicionar(novoProduto);

        // 2. Limpa o formulário
        form.reset();
        nomeInput.focus();

        // 3. Atualiza a tabela com os dados novos do banco
        await atualizarTabela();

    } catch (error) {
        // Se der erro no adicionar, não limpa o form nem atualiza a tabela
        console.warn("Operação cancelada devido a erro.");
    }
});

// Função que desenha a tabela na tela
async function atualizarTabela() {
    // 1. Busca dados atualizados do Java
    const produtos = await ProdutoService.listar();

    // 2. Limpa a tabela HTML atual
    tableBody.innerHTML = '';

    // 3. Verifica se tem itens
    if (produtos.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    } else {
        emptyMessage.style.display = 'none';
    }

    // 4. Cria as linhas (TR)
    produtos.forEach(produto => {
        const tr = document.createElement('tr');

        // Formatação de moeda brasileira
        const precoFormatado = produto.preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        // IMPORTANTE: Aqui usamos 'produto.nomeProduto' pois é assim
        // que o JSON vem do Java (olhe sua classe Produto.java)
        tr.innerHTML = `
            <td>#${produto.id}</td>
            <td>${produto.nomeProduto}</td>
            <td class="price-col">${precoFormatado}</td>
            <td>
                <button class="btn-delete" onclick="deletarProduto(${produto.id})">
                    Excluir
                </button>
            </td>
        `;

        tableBody.appendChild(tr);
    });
}

// Torna a função acessível globalmente para o botão "Excluir" no HTML funcionar
window.deletarProduto = async function(id) {
    if (confirm("Tem certeza que deseja apagar este item permanentemente?")) {
        await ProdutoService.remover(id);
        await atualizarTabela();
    }
};