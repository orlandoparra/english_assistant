import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";

/**
 * Términos de Uso (/terminos).
 *
 * Reglas de uso de la plataforma, redactadas a partir de lo que ofrece hoy:
 * cuenta gratuita, contenido de autoaprendizaje por niveles y sin
 * certificaciones oficiales. Si se añaden pagos o planes, deben actualizarse.
 *
 * Borrador: conviene que lo revise un abogado antes de un uso comercial.
 */

export const metadata: Metadata = {
  title: "Términos de Uso | English Assistant",
  description: "Términos y condiciones de uso de la plataforma English Assistant.",
};

const CONTACT_EMAIL = "orlandov74@gmail.com";

export default function TermsPage() {
  return (
    <LegalPage title="Términos de Uso" updated="2 de diciembre de 2026">
      <p>
        Estos términos regulan el uso de English Assistant, una plataforma para aprender inglés
        administrada por Orlando Parra Vargas, persona natural, en Colombia. Al crear una cuenta o
        usar la plataforma, aceptas estos términos.
      </p>

      <LegalSection title="1. Qué ofrece la plataforma">
        <p>
          English Assistant ofrece contenido de autoaprendizaje de inglés organizado por los niveles
          del Marco Común Europeo de Referencia (A1 a C2). Hoy la cuenta es gratuita. Si en el
          futuro se ofrecen servicios de pago, sus condiciones se informarán antes de contratarlos.
        </p>
        <p>
          La plataforma no emite certificados oficiales de inglés y no garantiza un resultado
          concreto, como aprobar un examen, ya que el avance depende de la dedicación de cada
          persona.
        </p>
      </LegalSection>

      <LegalSection title="2. Tu cuenta">
        <ul>
          <li>Debes dar información verdadera al registrarte.</li>
          <li>
            Eres responsable de mantener tu contraseña en secreto y de lo que se haga con tu cuenta.
          </li>
          <li>Si crees que alguien accedió a tu cuenta, cambia tu contraseña y avísanos.</li>
          <li>
            Si eres menor de edad, debes usar la plataforma con la autorización de tu padre, madre
            o representante legal.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Uso permitido">
        <p>Te comprometes a no:</p>
        <ul>
          <li>Usar la plataforma para fines ilegales.</li>
          <li>Intentar acceder a cuentas ajenas o a partes del sistema sin autorización.</li>
          <li>Interferir con el funcionamiento o la seguridad de la plataforma.</li>
          <li>Copiar, vender o distribuir el contenido de la plataforma sin permiso.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Propiedad intelectual">
        <p>
          Los textos, diseños, el logotipo y el contenido de English Assistant pertenecen a su
          titular o se usan con autorización. Puedes usarlos para tu aprendizaje personal, pero no
          reproducirlos ni explotarlos comercialmente sin permiso escrito.
        </p>
      </LegalSection>

      <LegalSection title="5. Disponibilidad y responsabilidad">
        <p>
          Procuramos que la plataforma funcione de forma continua, pero puede haber
          interrupciones por mantenimiento, fallos técnicos o causas ajenas. La plataforma se ofrece
          «tal como está» y, en la medida que la ley lo permita, no somos responsables de daños
          derivados de esas interrupciones o del uso del contenido.
        </p>
      </LegalSection>

      <LegalSection title="6. Suspensión de la cuenta">
        <p>
          Podemos suspender o cerrar una cuenta que incumpla estos términos. También puedes pedir
          que eliminemos tu cuenta en cualquier momento escribiendo a{" "}
          <a className="font-medium text-[#1d54d8] underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalSection>

      <LegalSection title="7. Datos personales">
        <p>
          El tratamiento de tus datos se explica en la{" "}
          <Link className="font-medium text-[#1d54d8] underline" href="/privacidad">
            Política de Tratamiento de Datos Personales
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="8. Cambios en estos términos">
        <p>
          Podemos actualizar estos términos. Si el cambio es importante, te lo informaremos en la
          plataforma. Seguir usándola después del cambio implica que lo aceptas.
        </p>
      </LegalSection>

      <LegalSection title="9. Ley aplicable">
        <p>Estos términos se rigen por las leyes de la República de Colombia.</p>
      </LegalSection>

      <LegalSection title="10. Contacto">
        <p>
          Para cualquier duda sobre estos términos, escríbenos a{" "}
          <a className="font-medium text-[#1d54d8] underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
