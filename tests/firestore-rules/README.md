# Pruebas de las reglas de Firestore

Corren contra el emulador local (requiere Java). Ninguna prueba toca el proyecto real.

```bash
cd tests/firestore-rules
npm install
npm test
```

Cada línea dice `OK` si la regla se comporta como se espera, o `FALLA` si no. Correrlas antes de cada
`firebase deploy --only firestore:rules`.
