# Configuração inicial Firebase — VoltCheck

**Estágio:** código preparado; não conectado a projeto de produção.

1. Conectar o Firebase à conta autorizada do projeto.
2. Criar/selecionar projeto Firebase, registrar o app Web e obter configuração.
3. Configurar Authentication (e-mail/senha) e Cloud Firestore.
4. Copiar `.env.example` para `.env.local` e preencher parâmetros Web.
5. Testar `firestore.rules` em Emulator Suite, incluindo negações cross-tenant.
6. Integrar os serviços `js/firebase/*` ao fluxo 1.3 (hoje simulado).
7. Configurar credenciais de deploy via segredos do GitHub Actions/Firebase CLI, nunca em código.

**Importante:** associação administrador-rede em `networks/{id}/members/{uid}` só pode ser criada por backend Admin SDK. Lançamentos financeiros, cobrança e estado físico dos conectores devem ser autoritativos no servidor, não no navegador. O fluxo LGPD real também exige exclusão server-side.

Os dados completos da UI 1.3 ainda precisam ser enviados ao repositório; este commit prepara a infraestrutura e os contratos do Firebase.
