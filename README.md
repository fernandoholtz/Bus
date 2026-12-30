# VoltCheck — repositório inicial

Projeto de aplicativo mobile-first para motoristas de veículos elétricos e gestão de redes de eletropostos.

## Estado atual
- Protótipo navegável **1.3**, preservado em pacote local completo (HTML, CSS, ES Modules, dados e assets).
- Estrutura de integração do **Firebase Authentication + Cloud Firestore** em preparação.
- O login do protótipo é **simulado**; não existe autenticação real, pagamentos reais ou telemetria real.
- O Firebase ainda precisa ser conectado a um projeto seu e os fluxos devem ser migrados de forma controlada.

## Arquitetura Firebase
- `stations/{stationId}`: catálogo público de eletropostos.
- `networks/{networkId}/members/{uid}`: papel de administrador (cadastro somente por serviço confiável).
- `incidents/{incidentId}`: relatos de falha vinculados a motorista e rede.
- `networks/{networkId}/finance/{id}`: leitura autorizada para gestores, escrita somente no servidor.
- `users/{uid}/sessions/{id}`: histórico de recargas.

## Preparação
1. Conectar/criar projeto no [Firebase Console](https://console.firebase.google.com/).
2. Ativar Authentication (e-mail/senha) e Cloud Firestore.
3. Registrar aplicativo Web e preencher `.env.local` usando `.env.example`.
4. Testar as regras com Emulator Suite antes do primeiro deploy.
5. Migrar a UI e o store local para os serviços Firebase, mantendo modo demonstração isolado.

**Segurança:** jamais versionar credenciais do Admin SDK, service accounts, tokens ou senhas.
O repositório é **público**. Configuração Web do Firebase não é chave administrativa; acesso efetivo depende das Security Rules.
