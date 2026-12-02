import { legal } from "@/constants/legal";
import {
  LegalHeader,
  LegalBody,
  LangBlock,
  LangDivider,
  RevokeList,
} from "@/components/LegalShell";

export const metadata = {
  title: "Instrucciones para la eliminación de datos",
  description:
    "Cómo solicitar a Mostaza Studio S.A.S. la eliminación de los datos y tokens obtenidos de Meta, Google (YouTube), TikTok, X y LinkedIn, y cómo retirar el acceso de la aplicación en cada plataforma.",
  alternates: { canonical: "/eliminacion-de-datos" },
  robots: { index: true, follow: true },
};

export default function EliminacionDeDatosPage() {
  const { company } = legal;
  const subject = "Eliminación de datos";

  return (
    <>
      <LegalHeader
        title="Instrucciones para la eliminación de datos"
        subtitle="Cómo pedir que eliminemos los datos y los tokens asociados a tus cuentas. Esta página incluye una versión en español y una versión en inglés."
      />

      <LegalBody>
        <LangBlock lang="es">
          <h2>1. Cómo solicitar la eliminación</h2>
          <p>
            Escríbenos a{" "}
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(
                subject
              )}`}
            >
              {company.email}
            </a>{" "}
            con el asunto <strong>&quot;{subject}&quot;</strong> e indícanos:
          </p>
          <ul>
            <li>La plataforma involucrada (Facebook, Instagram, YouTube, TikTok, X o LinkedIn).</li>
            <li>
              El nombre de usuario, el identificador o la URL de la cuenta sobre
              la que pides la eliminación.
            </li>
            <li>
              Un correo de contacto para confirmarte que la eliminación se
              realizó.
            </li>
          </ul>
          <p>
            Podemos pedirte una verificación adicional para confirmar que
            administras esa cuenta, antes de proceder.
          </p>

          <h2>2. Plazo de respuesta</h2>
          <p>
            Atendemos la solicitud en un plazo máximo de{" "}
            <strong>15 días hábiles</strong> contados desde que la recibimos.
            Una vez procesada, eliminamos los datos asociados a la cuenta y los
            tokens de acceso correspondientes, y te confirmamos por correo.
          </p>

          <h2>3. Qué se elimina</h2>
          <ul>
            <li>Los tokens de acceso entregados por la plataforma al autorizar la conexión.</li>
            <li>
              El resumen de métricas históricas que hubiéramos almacenado de esa
              cuenta.
            </li>
            <li>El texto de publicaciones que hubiéramos guardado para los reportes.</li>
          </ul>
          <p>
            Los reportes ya entregados al cliente quedan en su poder; si deseas
            que también eliminemos nuestras copias de trabajo, indícalo en el
            mismo correo.
          </p>

          <h2>4. Cómo retirar el acceso de la aplicación</h2>
          <p>
            Puedes cortar el acceso de inmediato desde la configuración de cada
            plataforma, sin esperar a nuestra respuesta. Hacerlo invalida el
            token al instante; la eliminación de los datos ya almacenados sigue
            requiriendo la solicitud de la sección 1.
          </p>
          <RevokeList lang="es" />

          <h2>5. Contacto</h2>
          <p>
            {company.name} — {company.country}
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            <a href="/privacidad">Política de privacidad</a>
          </p>
          <p>Última actualización: {legal.updatedAt.es}.</p>
        </LangBlock>

        <LangDivider label="English version" />

        <LangBlock lang="en">
          <h2>Data Deletion Instructions</h2>

          <h3>1. How to request deletion</h3>
          <p>
            Write to{" "}
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(
                subject
              )}`}
            >
              {company.email}
            </a>{" "}
            with the subject <strong>&quot;{subject}&quot;</strong> (Spanish for
            &quot;Data deletion&quot;) and tell us:
          </p>
          <ul>
            <li>
              The platform involved (Facebook, Instagram, YouTube, TikTok, X or
              LinkedIn).
            </li>
            <li>
              The username, identifier or URL of the account you are requesting
              deletion for.
            </li>
            <li>
              A contact email address so we can confirm the deletion was
              completed.
            </li>
          </ul>
          <p>
            We may ask for additional verification that you manage the account
            before proceeding.
          </p>

          <h3>2. Response time</h3>
          <p>
            We handle requests within a maximum of{" "}
            <strong>15 business days</strong> from the date we receive them.
            Once processed, we delete the data associated with the account and
            the corresponding access tokens, and confirm by email.
          </p>

          <h3>3. What gets deleted</h3>
          <ul>
            <li>
              The access tokens issued by the platform when the connection was
              authorized.
            </li>
            <li>
              The summary of historical metrics we had stored for that account.
            </li>
            <li>Any post text we had stored to build the reports.</li>
          </ul>
          <p>
            Reports already delivered to the client remain in the client&apos;s
            possession; if you also want us to delete our working copies, say so
            in the same email.
          </p>

          <h3>4. How to remove the application&apos;s access</h3>
          <p>
            You can cut off access immediately from each platform&apos;s
            settings, without waiting for our reply. Doing so invalidates the
            token right away; deleting data we already stored still requires the
            request described in section 1.
          </p>
          <RevokeList lang="en" />

          <h3>5. Contact</h3>
          <p>
            {company.name} — {company.country}
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            <a href="/privacidad">Privacy policy</a>
          </p>
          <p>Last updated: {legal.updatedAt.en}.</p>
        </LangBlock>
      </LegalBody>
    </>
  );
}
