# 📡 Configuração da API Backend

Este documento descreve a estrutura esperada da API backend para integração com o frontend.

## 🔗 URL Base

A URL base da API deve ser configurada no arquivo `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api' // Altere para sua URL
};
```

## 📋 Endpoints Necessários

### 1. Criar Empréstimo
**POST** `/api/emprestimos`

**Request Body:**
```json
{
  "nome": "João Silva",
  "telefone": "(18) 99999-9999",
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "telefone": "(18) 99999-9999",
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis",
  "dataEmprestimo": "01/01/2024"
}
```

**Erro (400/500):**
```json
{
  "mensagem": "Erro ao criar empréstimo"
}
```

---

### 2. Buscar Empréstimos por Telefone
**GET** `/api/emprestimos/buscar?telefone={telefone}`

**Exemplo:** `/api/emprestimos/buscar?telefone=(18)%2099999-9999`

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "telefone": "(18) 99999-9999",
    "titulo": "Dom Casmurro",
    "autor": "Machado de Assis",
    "dataEmprestimo": "01/01/2024"
  },
  {
    "id": 2,
    "nome": "João Silva",
    "telefone": "(18) 99999-9999",
    "titulo": "O Cortiço",
    "autor": "Aluísio Azevedo",
    "dataEmprestimo": "02/01/2024"
  }
]
```

**Response vazio (200 OK):**
```json
[]
```

**Erro (500):**
```json
{
  "mensagem": "Erro ao buscar empréstimos"
}
```

---

### 3. Devolver Livro (Deletar Empréstimo)
**DELETE** `/api/emprestimos/{id}`

**Exemplo:** `/api/emprestimos/1`

**Response (200 OK):**
```json
{}
```
ou status 204 No Content (sem body)

**Erro (404/500):**
```json
{
  "mensagem": "Empréstimo não encontrado"
}
```

---

## 🔒 CORS

Certifique-se de que o backend permite requisições do frontend. Adicione os headers CORS:

```
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

## 📝 Exemplo de Backend (Node.js/Express)

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let emprestimos = [];
let proximoId = 1;

// Criar empréstimo
app.post('/api/emprestimos', (req, res) => {
  const { nome, telefone, titulo, autor } = req.body;
  
  const novoEmprestimo = {
    id: proximoId++,
    nome,
    telefone,
    titulo,
    autor,
    dataEmprestimo: new Date().toLocaleDateString('pt-BR')
  };
  
  emprestimos.push(novoEmprestimo);
  res.json(novoEmprestimo);
});

// Buscar por telefone
app.get('/api/emprestimos/buscar', (req, res) => {
  const { telefone } = req.query;
  const resultado = emprestimos.filter(emp => emp.telefone === telefone);
  res.json(resultado);
});

// Deletar empréstimo
app.delete('/api/emprestimos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  emprestimos = emprestimos.filter(emp => emp.id !== id);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('Backend rodando em http://localhost:3000');
});
```

## ✅ Checklist de Integração

- [ ] Backend está rodando e acessível
- [ ] URL da API configurada em `environment.ts`
- [ ] CORS configurado no backend
- [ ] Endpoints retornam dados no formato esperado
- [ ] Tratamento de erros implementado



