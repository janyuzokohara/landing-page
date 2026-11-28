# Kohara — Portfólio orientado a dados

Execute `python3 -m http.server 8000` na raiz. Abra http://localhost:8000.

Edite data/projects.json para cadastrar projetos; use slug único, caminhos relativos e published true para exibir. Os quatro exemplos e desenhos SVG são ilustrativos. Não coloque dados privados no JSON: mesmo published false é acessível publicamente.

Publique os arquivos estáticos no GitHub Pages.

## Footer e contador

O footer está presente nos dois HTML e compartilha CSS e JS. Para ativar o contador, crie uma conta em https://www.goatcounter.com/, habilite “Allow adding visitor counts on your website” nas configurações e informe o código do site em `GOATCOUNTER_CODE`, no arquivo `js/footer.js`. Não coloque tokens ou senhas no repositório. O contador usa TOTAL.json, pode ter atraso de até quatro horas e não equivale a pessoas únicas. A coleta é desativada em localhost e HTTP. Antes da ativação, aparece “Não configurado”. Revise a informação de privacidade do site antes de ativar a coleta externa. Documentação: https://www.goatcounter.com/help/visitor-counter.
