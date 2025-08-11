# Arquitetura - EduTrack (exemplo)

Este documento descreve, de forma resumida, a arquitetura proposta:

- Backend: Node.js + Express
- Banco de Dados: MongoDB (ou PostgreSQL, conforme escolha)
- Frontend: React
- Autenticação: JWT
- Deploy: Docker + GitHub Actions para CI/CD

Diagrama lógico (resumo):
- Cliente (React) <-> API REST (Express) <-> Banco de Dados
