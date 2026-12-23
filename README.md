# Wassila web

## Conectar el formulario con la agenda

La web estática necesita Supabase para que los envíos de clientes aparezcan en la agenda desde cualquier dispositivo.

1. Crea un proyecto gratuito en Supabase y elige una región de la UE.
2. En **SQL Editor**, ejecuta el contenido de `supabase-schema.sql`.
3. En **Authentication > Users**, crea tu usuario con email y contraseña. No habilites el registro público.
4. En **Project Settings > API**, copia el **Project URL** y la **anon/publishable key**. Nunca uses ni compartas `service_role` o una secret key.
5. Pásame esos dos valores para conectar `supabase-config.js` y publicar la integración.

El formulario solo tiene permiso para crear solicitudes. Leer y actualizar solicitudes requiere iniciar sesión en la agenda. Los datos no se guardan en localStorage del cliente.
