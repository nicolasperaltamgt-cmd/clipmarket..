# RECOVER · demo comercial

Demo para preventa. Datos y empresas ficticios; no envía mensajes ni usa APIs.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # sitio estático en out/
npm run single   # además genera dist/recover-demo.html (se abre sin servidor)
python3 scripts/e2e.py   # pruebas de flujos (requiere Playwright)
```

| Ruta | Contenido |
|---|---|
| `#/` | Landing con calculadora y contacto |
| `#/demo` | Panel, oportunidad y cotizador con PDF |
| `#/presentacion` | Recorrido guiado de 7 pasos (flechas del teclado) |
| `#/config` | Nombre, logo, colores, productos, precios, rubro y datos |

## Antes de una reunión
1. En `#/config` elegí el rubro, cargá empresa, logo, productos y tu WhatsApp/correo.
2. Exportá el archivo de configuración: los cambios viven solo en ese navegador.
3. Abrí `#/presentacion` y ensayá una vez.

Para que el sitio publicado muestre tu contacto, completá `contact` en `src/lib/config.ts`.

## Publicación gratuita
- **Netlify Free**: permite proyectos comerciales ([anuncio oficial](https://netlify.com/blog/introducing-netlify-free-plan)). 300 créditos por mes; verificá las [condiciones vigentes](https://netlify.com/pricing).
  Importá este repo, build `npm run build`, carpeta `out`. O arrastrá `out/` a Netlify Drop.
- **Vercel Hobby**: no usar, está limitado a uso no comercial.
- **GitHub Pages**: no está pensado para alojar un negocio online y requeriría ajustar `basePath`.

## Limitaciones actuales
- Sin backend, usuarios, base de datos ni integraciones.
- El análisis y el mensaje salen de reglas y plantillas, no de IA.
- El envío y la respuesta son simulados.
- El formulario no guarda pedidos: el visitante los manda por WhatsApp o correo.
- Ilustraciones vectoriales, no fotografías.
- Con otros rubros, el texto de la landing sigue orientado a viviendas modulares.
- El nombre RECOVER no está verificado como marca ni dominio.

## Para convertirlo en producto
1. Cliente piloto con alcance firmado y línea de base medida (tiempo de respuesta, seguimiento, cierre).
2. Base de datos y login (un cliente, una instancia).
3. Importación desde planilla o CRM; reemplaza `src/lib/data.ts`.
4. WhatsApp Business Platform con consentimiento y plantillas aprobadas (tiene costo).
5. Análisis y borradores con IA, con aprobación humana obligatoria.
6. Protección de datos personales (Ley 25.326 en Argentina): contrato, accesos, borrado.
7. Registro de actividad, copias de seguridad y soporte.
