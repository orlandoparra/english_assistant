import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";

/**
 * Política de Tratamiento de Datos Personales (/privacidad).
 *
 * Redactada según la Ley 1581 de 2012 y el Decreto 1377 de 2013 (Colombia), a
 * partir de lo que la plataforma hace realmente: datos del registro, contraseña
 * guardada como hash Argon2, sesión en el navegador y recuperación de
 * contraseña. Si la plataforma cambia (pagos, correo real, analítica, cookies),
 * este texto debe actualizarse.
 *
 * Borrador: conviene que lo revise un abogado antes de un uso comercial.
 */

export const metadata: Metadata = {
  title: "Política de Privacidad | English Assistant",
  description: "Política de Tratamiento de Datos Personales de English Assistant.",
};

const CONTACT_EMAIL = "orlandov74@gmail.com";
const CONTACT_PHONE = "+57 322 304 5395";

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de Tratamiento de Datos Personales" updated="2 de diciembre de 2026">
      <p>
        Esta política explica qué datos personales recoge English Assistant, para qué los usa, cómo
        los protege y cómo puedes ejercer tus derechos sobre ellos. Se rige por la Ley 1581 de 2012,
        el Decreto 1377 de 2013 y las demás normas colombianas de protección de datos personales.
      </p>

      <LegalSection title="1. Responsable del tratamiento">
        <ul>
          <li>Nombre: Orlando Parra Vargas (persona natural).</li>
          <li>Plataforma: English Assistant.</li>
          <li>
            Correo electrónico: <a className="font-medium text-[#1d54d8] underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
          <li>Teléfono: {CONTACT_PHONE}</li>
          <li>País: Colombia.</li>
        </ul>
      </LegalSection>

      <LegalSection title="2. Datos que recogemos">
        <p>Al crear tu cuenta te pedimos:</p>
        <ul>
          <li>Nombre y apellido.</li>
          <li>Correo electrónico.</li>
          <li>Contraseña.</li>
          <li>Tu nivel de inglés (A1 a C2).</li>
        </ul>
        <p>
          También guardamos la fecha en que creas tu cuenta y la fecha y versión de estos documentos
          que aceptaste al registrarte, como prueba de tu autorización. No pedimos datos sensibles
          (como datos de salud, origen étnico u opiniones políticas), ni datos bancarios o de pago.
        </p>
      </LegalSection>

      <LegalSection title="3. Para qué usamos tus datos">
        <ul>
          <li>Crear y administrar tu cuenta.</li>
          <li>Permitirte iniciar sesión de forma segura.</li>
          <li>Mostrarte el contenido de tu nivel y tu progreso en la plataforma.</li>
          <li>Ayudarte a recuperar tu contraseña si la olvidas.</li>
          <li>Responder tus consultas y solicitudes.</li>
        </ul>
        <p>
          No vendemos, alquilamos ni compartimos tus datos con terceros para publicidad. Solo los
          entregaríamos a una autoridad si una ley o una orden judicial lo exige.
        </p>
      </LegalSection>

      <LegalSection title="4. Cómo protegemos tus datos">
        <ul>
          <li>
            Tu contraseña nunca se guarda tal como la escribes. Se almacena cifrada mediante un
            algoritmo de hash seguro (Argon2), de forma que ni siquiera el administrador de la
            plataforma puede conocerla.
          </li>
          <li>
            Los enlaces para restablecer la contraseña son de un solo uso y caducan en pocos
            minutos. También se guardan cifrados.
          </li>
          <li>
            Al cambiar o restablecer tu contraseña, se cierran automáticamente las sesiones abiertas
            anteriormente.
          </li>
          <li>Las sesiones caducan pasado un tiempo sin necesidad de que hagas nada.</li>
        </ul>
        <p>
          Ningún sistema es completamente infalible, pero aplicamos medidas razonables para evitar
          el acceso no autorizado, la pérdida o el uso indebido de tu información.
        </p>
      </LegalSection>

      <LegalSection title="5. Almacenamiento en tu navegador (cookies)">
        <p>
          La plataforma no usa cookies de publicidad ni de análisis. Para mantener tu sesión
          iniciada, guarda un código de acceso en el almacenamiento de tu navegador
          (<em>localStorage</em> o <em>sessionStorage</em>, según marques la opción «Recordarme»).
          Ese código se borra al cerrar sesión, y puedes eliminarlo en cualquier momento desde la
          configuración de tu navegador.
        </p>
      </LegalSection>

      <LegalSection title="6. Tus derechos">
        <p>Como titular de tus datos tienes derecho a:</p>
        <ul>
          <li>Conocer, actualizar y rectificar tus datos personales.</li>
          <li>Solicitar prueba de la autorización que nos diste.</li>
          <li>Ser informado sobre el uso que les damos.</li>
          <li>Revocar la autorización y pedir que eliminemos tus datos.</li>
          <li>Acceder gratuitamente a tus datos.</li>
          <li>
            Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones
            a la ley de protección de datos.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Cómo ejercer tus derechos">
        <p>
          Escríbenos a <a className="font-medium text-[#1d54d8] underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
          indicando tu nombre, el correo de tu cuenta y lo que solicitas.
        </p>
        <ul>
          <li>
            <strong>Consultas</strong> (por ejemplo, saber qué datos tuyos tenemos): las respondemos
            en un máximo de 10 días hábiles. Si necesitamos más tiempo, te avisaremos, y la
            ampliación no superará 5 días hábiles adicionales.
          </li>
          <li>
            <strong>Reclamos</strong> (por ejemplo, corregir o eliminar tus datos): los atendemos en
            un máximo de 15 días hábiles. Si necesitamos más tiempo, te avisaremos, y la ampliación
            no superará 8 días hábiles adicionales.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="8. Conservación de los datos">
        <p>
          Conservamos tus datos mientras tu cuenta esté activa. Si pides eliminar tu cuenta,
          borraremos tus datos, salvo los que una ley nos obligue a conservar.
        </p>
      </LegalSection>

      <LegalSection title="9. Autorización">
        <p>
          Al crear tu cuenta y marcar la casilla de aceptación, autorizas de forma previa, expresa e
          informada el tratamiento de tus datos según esta política.
        </p>
      </LegalSection>

      <LegalSection title="10. Cambios en esta política">
        <p>
          Si cambiamos esta política de forma importante, te lo informaremos en la plataforma. La
          fecha de la última actualización aparece al inicio de esta página.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
