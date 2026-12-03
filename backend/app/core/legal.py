"""Versión vigente de los documentos legales (Términos de Uso y Política de Privacidad).

Al registrarse, el usuario acepta la versión indicada aquí y queda guardada en
su fila (``users.terms_version``) junto con la fecha (``users.terms_accepted_at``).
Es la prueba de la autorización que exige el Decreto 1377 de 2013.

Cuando cambien los textos de /terminos o /privacidad de forma importante, hay
que actualizar esta constante (y la fecha "Última actualización" de esas
páginas), para saber qué versión aceptó cada usuario.
"""

LEGAL_TERMS_VERSION = "2026-12-02"
