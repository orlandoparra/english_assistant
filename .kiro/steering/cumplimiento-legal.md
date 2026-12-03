# Cumplimiento legal: Términos de Uso y Política de Privacidad

El dueño del proyecto (Orlando Parra Vargas, persona natural en Colombia) no
tiene experiencia legal. Pidió expresamente que **se le avise** cada vez que un
cambio en la plataforma afecte sus documentos legales, y que **se actualicen**
los documentos y se le explique qué cambió y por qué.

## Documentos afectados

- `frontend/src/app/privacidad/page.tsx` — Política de Tratamiento de Datos Personales.
- `frontend/src/app/terminos/page.tsx` — Términos de Uso.
- `backend/app/core/legal.py` — constante `LEGAL_TERMS_VERSION` (versión aceptada por cada usuario).
- `docs/terminos-legales.html` — documento de soporte que explica la normativa y las decisiones.

Normativa de referencia: Ley 1581 de 2012 y Decreto 1377 de 2013 (Colombia).

## Cuándo avisar (siempre que el cambio haga esto)

- Pedir, guardar o mostrar un **dato personal nuevo** (teléfono, foto, fecha de nacimiento, ubicación, documento de identidad...).
- Cambiar **para qué** se usan los datos.
- Compartir datos con un **tercero**: proveedor de correo real (SendGrid, Resend...), hosting, analítica, pasarela de pagos, IA externa.
- Añadir **cookies**, píxeles, publicidad o estadísticas (Google Analytics, Meta Pixel...).
- Añadir **pagos**, planes, precios o suscripciones.
- Cambiar **cómo se protegen** los datos (hash de contraseñas, tokens, sesión) o **dónde** se guardan (p. ej. pasar de SQLite a un servidor en otro país).
- Cambiar **cuánto tiempo** se conservan los datos o cómo se borran.
- Cambiar los **datos de contacto** del responsable (correo, teléfono).
- Permitir o dirigir la plataforma a **menores de edad**.
- Cambiar lo que la plataforma **ofrece o promete** (certificados, tutores, clases en vivo), porque los Términos lo describen.

## Qué hacer cuando ocurra

1. Avisar al usuario **antes o junto con el cambio**, en lenguaje sencillo: qué cambia y qué apartado legal afecta.
2. Proponer y, si lo aprueba, aplicar la actualización en `privacidad/page.tsx` y/o `terminos/page.tsx`.
3. Actualizar la fecha "Última actualización" (prop `updated` de `LegalPage`) en las páginas modificadas.
4. Subir `LEGAL_TERMS_VERSION` en `backend/app/core/legal.py` a la nueva fecha (formato `AAAA-MM-DD`) si el cambio es importante.
5. Registrar el cambio en el historial de `docs/terminos-legales.html`.
6. Recordar que son borradores: para uso comercial conviene la revisión de un abogado.

Si el cambio no afecta nada de la lista anterior, no hace falta avisar.

## Hechos que los textos legales dan por ciertos (no contradecir sin avisar)

- Datos recogidos: nombre, apellido, correo, contraseña (solo como hash Argon2), nivel de inglés, fecha de registro, fecha y versión de aceptación de los términos.
- No se piden datos sensibles, bancarios ni de pago. No hay cookies de publicidad ni de análisis.
- La sesión se guarda en `localStorage`/`sessionStorage` del navegador.
- Los enlaces de recuperación de contraseña son de un solo uso, caducan y se guardan como hash.
- Hoy el correo de recuperación **no se envía** a ningún proveedor externo (`ConsoleEmailService` lo escribe en consola). Conectar un proveedor real es un cambio que **sí** afecta la política (tercero que recibe el correo del usuario).
- La plataforma es gratuita, de autoaprendizaje, sin tutores, sin clases en vivo y sin certificados oficiales.
- Contacto del responsable: orlandov74@gmail.com · +57 322 304 5395.
