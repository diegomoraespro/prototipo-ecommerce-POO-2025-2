# 📦 Sistema de Controle de Estoque

Um projeto **Full-Stack simples e direto**, com API em **Spring Boot** e frontend estático em **HTML/CSS/JS**, voltado para estudo e portfólio.

---

## 🚀 Tecnologias

### **Backend**
- Java 21
- Spring Boot 3
- Spring Data JPA
- Banco H2 (arquivo)
- Maven
- Lombok

### **Frontend**
- HTML5 / CSS3
- JavaScript (ES6+ — Fetch API)

---

## 📂 Estrutura do Projeto

```
src/
├── java/
│   ├── controller/   # Endpoints REST
│   ├── service/      # Regras de negócio
│   ├── repository/   # Acesso ao banco (JPA)
│   └── model/        # Entidades
│
└── resources/
    ├── application.yml
    └── static/
        ├── index.html
        ├── css/
        └── js/
```

---

## ⚙️ Como Executar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/ecommerce.git
cd ecommerce
```
2. Execute:
```bash
mvn spring-boot:run
```
3. Acesse o frontend:
```
http://localhost:8080/
```
4. Console H2 (opcional):
```
http://localhost:8080/h2-console
```

---

## 🗄️ Banco H2

| Configuração | Valor |
|--------------|-------|
| Driver | org.h2.Driver |
| URL | jdbc:h2:file:./data/banco |
| Usuário | admin |
| Senha | 1234 |

> No `application.yml`, use:
> - `update` → mantém dados
> - `create-drop` → reseta o banco

---

## 🔌 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|------------|
| GET | `/produtos` | Lista produtos |
| POST | `/produtos` | Cria produto |
| DELETE | `/produtos/{id}` | Remove produto |

### Exemplo de Body (POST)
```json
{
  "nomeProduto": "Teclado",
  "preco": 150
}
```

---

## 🛠️ Notas de Implementação

- JavaScript utiliza apenas **Fetch API**.
- Projeto segue **arquitetura em camadas**: Controller → Service → Repository.
- Lombok reduz código repetitivo.
- CORS liberado para uso local.

---

## 📜 Licença
Projeto criado para estudo e portfólio.

