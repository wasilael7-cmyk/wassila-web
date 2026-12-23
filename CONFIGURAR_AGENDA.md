# Configurar la agenda gratuita

1. Crea una hoja nueva en Google Sheets.
2. Abre Extensiones > Apps Script.
3. Pega el contenido de `apps-script.gs`.
4. Cambia `TOKEN` por un código secreto.
5. Implementa como aplicación web:
   - Ejecutar como: tú.
   - Quién tiene acceso: cualquiera.
6. Copia la URL `/exec` del despliegue.
7. En `index.html`, sustituye `PEGAR_URL_DEL_SCRIPT` por esa URL.
8. Abre `/agenda/`, entra con el PIN configurado y guarda la URL y el mismo código secreto en Ajustes.

Las solicitudes llegan a la hoja y la agenda las importa como solicitudes nuevas.
