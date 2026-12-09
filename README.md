# RIA Odontologia Integrada — landing page demonstrativa

Site demo — não é o site oficial.

## Executar
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # gera a pasta dist/ (estática, pode abrir com qualquer servidor)
    npm run preview  # serve a pasta dist/

Stack: React + Vite + TypeScript + Tailwind CSS 4 + Lucide + Motion. Fontes self-hosted (Cormorant Garamond + Manrope).

## Fotos (public/images)
Originais do Drive (01 a 08). Versões `-card` são recortes sem os textos de post do Instagram:
- 05-ortodontia-card.jpg: sem a frase "Eu escolhi me especializar em ortodontia"
- 06-harmonizacao-card.jpg: sem o título "Preenchimento labial?" e o rodapé
- 07-odontopediatria-card.jpg: sem o título "Verdades que eu falo..." e o rodapé
Para trocar uma foto, substitua o arquivo mantendo o mesmo nome.

Textos e contatos ficam em src/data.ts e nos componentes de src/components/.
