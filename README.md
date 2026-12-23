# Wassila web

## Activar agenda privada

1. Crea un proyecto gratuito en Supabase.
2. En el SQL Editor de Supabase, ejecuta `supabase-schema.sql`.
3. En Authentication > Providers, activa Email.
4. Crea una cuenta de administración en Authentication > Users.
5. Copia Project URL y Publishable/anon key desde Project Settings > API.
6. Completa `WASSILA_SUPABASE_URL` y `WASSILA_SUPABASE_ANON_KEY` en `supabase-config.js`.

El formulario público solo puede crear solicitudes. La agenda solo permite leer y actualizar solicitudes a usuarios autenticados.
