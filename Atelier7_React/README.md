# Atelier 7 - Panier, Stripe et export PDF
Catalogue en cartes, panier (use-shopping-cart, Material UI), paiement Stripe en mode test et export du panier en PDF (jsPDF).

Deux terminaux :
```bash
npm install
npm run server   # API sur http://localhost:3001
npm run dev      # application React
```
Pour tester le paiement : coller une cle `pk_test_...` dans `src/components/clientSide/Cart.jsx` (constante `STRIPE_KEY`).
