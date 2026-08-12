# Divisão de Custos

App React Native (Expo) do desafio da formação Rocketseat — divisão de despesas em atividades em grupo, consumindo a [Expense Split API](https://github.com/rocketseat-education/swift-expense-split-api).

## Funcionalidades

- Cadastro e login (JWT)
- Criar / editar atividades
- Listar atividades do usuário
- Resumo (estatísticas + atividades)
- Participantes com quem você já dividiu despesas
- Criar / editar despesas por atividade
- Status de pagamento: Pendente, Parcial, Pago

## Stack

- Expo SDK 57 + TypeScript
- NativeWind (Tailwind)
- React Navigation (Stack + Bottom Tabs)
- Context API
- Axios + AsyncStorage
- React Hook Form + Yup

## Pré-requisitos

- Node.js 20+
- Docker + Docker Compose (para a API)

## API local

A API fica em `../swift-expense-split-api` (clone da Rocketseat Education).

```bash
cd ../swift-expense-split-api
docker compose up -d
```

- Base URL: `http://localhost:8080/api/v1`
- Swagger: `http://localhost:8080/docs`

### Usuários de seed

| Email | Senha |
|-------|-------|
| alice@example.com | 12121212 |
| bob@example.com | 12121212 |
| charlie@example.com | 12121212 |
| diana@example.com | 12121212 |

## Rodar o app

```bash
npm install
npx expo start
```

No Android Emulator a API aponta para `http://10.0.2.2:8080/api/v1`. No iOS Simulator usa `localhost:8080`.

## Layout

Baseado no Figma [Divisão de despesas](https://www.figma.com/design/rfoX05SKC8oL1t0mvWDOLL/Divisão-de-despesas--Community-).
