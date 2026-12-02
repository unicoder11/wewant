# Conectar landing → Google Sheet (camino recomendado)

Usamos **Google Sheet + Apps Script**. El formulario de la web manda JSON y la planilla agrega una fila. No hace falta Google Forms ni `entry.XXXX`.

## Pasos

### 1. Crear la planilha

1. Abrí https://sheets.new
2. Título: `WeWant — Intenções`
3. Renombrá la pestaña a `intencoes`
4. En A1:K1 pegá:

```text
timestamp	nome	whatsapp	cnpj	estabelecimento	cidade	bairro	quantidade_litros	preco_limite	marcas	ref
```

(Separado por tab, o copiá desde Excel/Sheets.)

### 2. Instalar el script

1. En la Sheet: **Extensiones → Apps Script**
2. Borrá el código que aparece
3. Pegá el contenido de [`google-apps-script.js`](google-apps-script.js)
4. Guardá (ícono disco)

### 3. Publicar como aplicación web

1. **Implementar → Nueva implementación**
2. Tipo: **Aplicación web**
3. Descripción: `wewant-intents`
4. Ejecutar como: **Yo**
5. Quién tiene acceso: **Cualquier persona**
6. **Implementar** → autorizá la cuenta de Google
7. **Copiá la URL** (termina en `/exec`)

### 4. Pegar la URL en la landing

En `phase0/campaign.json`:

```json
"googleForm": {
  "appsScriptUrl": "https://script.google.com/macros/s/XXXX/exec",
  ...
}
```

Commit + push → Vercel actualiza. Probá `/participar` y mirá la fila nueva en la Sheet.

## Si algo falla

- La URL tiene que ser la de **aplicación web** (`/exec`), no la del editor.
- Después de editar el script: **Implementar → Administrar → Nueva versión**.
- Acceso: **Cualquier persona** (si no, el browser de la landing no puede postear).
