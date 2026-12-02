import { legal } from "@/constants/legal";
import {
  LegalHeader,
  LegalBody,
  LangBlock,
  LangDivider,
  RevokeList,
} from "@/components/LegalShell";

export const metadata = {
  title: "Política de privacidad y tratamiento de datos",
  description:
    "Cómo Mostaza Studio S.A.S. recolecta, usa, comparte y elimina la información obtenida de las APIs de Meta, Google (YouTube), TikTok, X y LinkedIn con autorización de sus clientes.",
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
};

// Párrafo exigido por la Google API Services User Data Policy. No modificar.
const GOOGLE_LIMITED_USE =
  "Mostaza Studio's use and transfer of information received from Google APIs to any other app will adhere to the Google API Services User Data Policy, including the Limited Use requirements.";

export default function PrivacidadPage() {
  const { company } = legal;

  return (
    <>
      <LegalHeader
        title="Política de privacidad y tratamiento de datos"
        subtitle="Cómo tratamos la información a la que accedemos con autorización de nuestros clientes. Esta página incluye una versión en español y una versión en inglés."
      />

      <LegalBody>
        <LangBlock lang="es">
          <h2>1. Quiénes somos</h2>
          <p>
            <strong>{company.name}</strong>, sociedad constituida en{" "}
            {company.country}, es la responsable del tratamiento de los datos
            descritos en esta política. Nuestro sitio web es{" "}
            <a href={company.site}>{company.siteLabel}</a> y el canal de
            contacto para asuntos de datos personales es{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>

          <h2>2. Alcance de esta política</h2>
          <p>
            Esta política aplica a las herramientas internas de Mostaza Studio
            que se conectan a las cuentas de redes sociales de nuestros
            clientes, siempre con la autorización expresa del cliente que
            administra esas cuentas. Estas herramientas no son productos
            públicos: se usan únicamente para prestar nuestros servicios de
            consultoría y generar los reportes de desempeño que el cliente nos
            encarga.
          </p>

          <h2>3. Qué datos tratamos</h2>
          <ul>
            <li>
              <strong>Métricas y estadísticas</strong> de las cuentas y
              publicaciones de nuestros clientes: alcance, impresiones,
              interacciones, seguidores y vistas, entre otras métricas
              equivalentes que cada plataforma expone.
            </li>
            <li>
              <strong>Contenido público de las publicaciones</strong> de esas
              cuentas: el texto publicado, su fecha y los identificadores que la
              plataforma asigna a cada publicación.
            </li>
            <li>
              <strong>Tokens de acceso</strong> que la plataforma entrega cuando
              el cliente autoriza la conexión, junto con el identificador de la
              cuenta autorizada.
            </li>
          </ul>
          <p>
            <strong>
              No recolectamos datos personales de los seguidores para
              perfilarlos, no construimos audiencias con ellos y no vendemos
              información a terceros.
            </strong>{" "}
            No accedemos a mensajes privados ni a información de contacto de los
            seguidores de nuestros clientes.
          </p>

          <h2>4. De dónde provienen los datos</h2>
          <p>
            Toda la información se obtiene a través de las APIs oficiales de
            cada plataforma, con la autorización del titular de la cuenta:
          </p>
          <ul>
            <li>Meta: APIs de Facebook e Instagram.</li>
            <li>
              Google: YouTube Data API y YouTube Analytics API (YouTube API
              Services).
            </li>
            <li>TikTok, X y LinkedIn: sus respectivas APIs oficiales.</li>
          </ul>
          <p>
            No usamos scraping ni ningún método que eluda los términos de las
            plataformas.
          </p>

          <h2>5. Para qué usamos los datos</h2>
          <p>
            La única finalidad es <strong>generar reportes de desempeño</strong>{" "}
            para el cliente dueño de la cuenta: consolidar sus métricas,
            analizarlas y entregarle conclusiones y recomendaciones sobre sus
            esfuerzos de marketing digital.
          </p>
          <p>
            <strong>Nuestro acceso es de solo lectura.</strong> No publicamos,
            no modificamos ni eliminamos contenido desde estas herramientas.
          </p>

          <h2>6. Autorización</h2>
          <p>
            El tratamiento se realiza con la autorización previa, expresa e
            informada del cliente que administra la cuenta, otorgada en el
            momento de conectar la aplicación en cada plataforma. Esa
            autorización puede revocarse en cualquier momento, como se explica
            en la sección 11.
          </p>

          <h2>7. Con quién compartimos los datos</h2>
          <p>
            Los datos se comparten únicamente con el cliente dueño de la cuenta.
            Además, nos apoyamos en proveedores que procesan la información por
            nuestra cuenta y solo para prestar el servicio:
          </p>
          <ul>
            <li>
              <strong>Infraestructura propia:</strong> un servidor administrado
              por Mostaza Studio donde se ejecutan nuestras automatizaciones
              (n8n).
            </li>
            <li>
              <strong>Google Workspace:</strong> para almacenar y entregar los
              reportes al cliente.
            </li>
            <li>
              <strong>Proveedores de inteligencia artificial:</strong> para
              analizar las métricas y redactar los hallazgos de los reportes.
            </li>
          </ul>
          <p>
            <strong>
              Nunca vendemos los datos ni los usamos con fines publicitarios, de
              segmentación o de entrenamiento de modelos propios.
            </strong>
          </p>

          <h2>8. Almacenamiento y seguridad</h2>
          <p>
            Los tokens de acceso se guardan de forma restringida, accesibles
            solo por el personal que opera las herramientas. De las métricas
            guardamos únicamente un resumen mínimo: el necesario para construir
            series históricas en los casos en que la plataforma no permite
            consultar esos datos después de cierto tiempo. Todo lo demás se
            consulta en vivo contra la API y no se conserva.
          </p>

          <h2>9. Retención y eliminación</h2>
          <p>
            Conservamos la información mientras dure la relación comercial con
            el cliente. Terminada la relación, o ante una solicitud de
            eliminación, los datos y los tokens asociados se eliminan en un plazo
            máximo de <strong>30 días</strong>. Las instrucciones para solicitar
            la eliminación están en{" "}
            <a href="/eliminacion-de-datos">
              {company.siteLabel}/eliminacion-de-datos
            </a>
            .
          </p>

          <h2>10. Derechos del titular</h2>
          <p>
            Conforme a la Ley 1581 de 2012 y al Decreto 1377 de 2013 de
            Colombia, el titular de los datos tiene derecho a:
          </p>
          <ul>
            <li>Conocer qué datos suyos tratamos y cómo los usamos.</li>
            <li>Actualizar y rectificar los datos inexactos o incompletos.</li>
            <li>
              Solicitar la supresión de los datos cuando no exista un deber legal
              o contractual de conservarlos.
            </li>
            <li>Revocar la autorización otorgada para el tratamiento.</li>
            <li>
              Presentar quejas ante la Superintendencia de Industria y Comercio.
            </li>
          </ul>
          <p>
            Para ejercer cualquiera de estos derechos, escríbenos a{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a> indicando la
            cuenta o la plataforma involucrada. Respondemos en un plazo máximo
            de 15 días hábiles.
          </p>

          <h2>11. Cómo revocar el acceso desde cada plataforma</h2>
          <p>
            Además de escribirnos, puedes retirar el acceso de nuestra
            aplicación directamente desde la configuración de cada plataforma.
            Al hacerlo, el token deja de funcionar de inmediato:
          </p>
          <RevokeList lang="es" />

          <h2>12. Uso de las APIs de Google y de YouTube</h2>
          <p>
            Nuestras herramientas usan los YouTube API Services para leer las
            métricas de los canales de nuestros clientes. Al autorizar la
            conexión, también aceptas los{" "}
            <a
              href="https://www.youtube.com/t/terms"
              target="_blank"
              rel="noopener noreferrer"
            >
              Términos de Servicio de YouTube
            </a>
            , y el tratamiento que Google hace de la información se rige por su{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de Privacidad
            </a>
            .
          </p>
          <p>{GOOGLE_LIMITED_USE}</p>
          <p>
            Puedes revocar el acceso de nuestra aplicación a tus datos de Google
            en cualquier momento desde{" "}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://myaccount.google.com/permissions
            </a>
            .
          </p>

          <h2>13. Cambios a esta política</h2>
          <p>
            Podemos actualizar esta política para reflejar cambios en nuestros
            servicios o en los requisitos de las plataformas. La versión vigente
            siempre estará publicada en esta página, con su fecha de última
            actualización.
          </p>

          <h2>14. Contacto</h2>
          <p>
            {company.name} — {company.country}
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            <a href={company.site}>{company.siteLabel}</a>
          </p>
          <p>Última actualización: {legal.updatedAt.es}.</p>
        </LangBlock>

        <LangDivider label="English version" />

        <LangBlock lang="en">
          <h2>Privacy Policy</h2>

          <h3>1. Who we are</h3>
          <p>
            <strong>{company.name}</strong>, a company incorporated in{" "}
            {company.country}, is the data controller for the information
            described in this policy. Our website is{" "}
            <a href={company.site}>{company.siteLabel}</a> and our contact
            address for personal data matters is{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>

          <h3>2. Scope</h3>
          <p>
            This policy covers Mostaza Studio&apos;s internal tools that connect
            to our clients&apos; social media accounts, always with the express
            authorization of the client who manages those accounts. These tools
            are not public products: they are used solely to deliver our
            consulting services and to produce the performance reports our
            clients ask us for.
          </p>

          <h3>3. What data we process</h3>
          <ul>
            <li>
              <strong>Metrics and statistics</strong> for our clients&apos;
              accounts and posts: reach, impressions, engagement, followers and
              views, along with equivalent metrics exposed by each platform.
            </li>
            <li>
              <strong>Public post content</strong> from those accounts: the
              published text, its date, and the identifiers each platform
              assigns to a post.
            </li>
            <li>
              <strong>Access tokens</strong> issued by the platform when the
              client authorizes the connection, together with the identifier of
              the authorized account.
            </li>
          </ul>
          <p>
            <strong>
              We do not collect personal data about followers for profiling, we
              do not build audiences from it, and we do not sell information to
              third parties.
            </strong>{" "}
            We do not access private messages or our clients&apos;
            followers&apos; contact information.
          </p>

          <h3>4. Sources of the data</h3>
          <p>
            All information is obtained through each platform&apos;s official
            APIs, with the account owner&apos;s authorization:
          </p>
          <ul>
            <li>Meta: Facebook and Instagram APIs.</li>
            <li>
              Google: YouTube Data API and YouTube Analytics API (YouTube API
              Services).
            </li>
            <li>TikTok, X and LinkedIn: their respective official APIs.</li>
          </ul>
          <p>
            We do not use scraping or any method that circumvents platform
            terms.
          </p>

          <h3>5. How we use the data</h3>
          <p>
            The only purpose is to{" "}
            <strong>generate performance reports</strong> for the client who
            owns the account: consolidating their metrics, analyzing them, and
            delivering conclusions and recommendations about their digital
            marketing efforts.
          </p>
          <p>
            <strong>Our access is read-only.</strong> We do not publish, modify
            or delete content through these tools.
          </p>

          <h3>6. Authorization</h3>
          <p>
            Processing is carried out with the prior, express and informed
            authorization of the client who manages the account, granted when
            connecting the application on each platform. That authorization can
            be revoked at any time, as explained in section 11.
          </p>

          <h3>7. Who we share data with</h3>
          <p>
            Data is shared only with the client who owns the account. We also
            rely on providers that process information on our behalf and solely
            to deliver the service:
          </p>
          <ul>
            <li>
              <strong>Our own infrastructure:</strong> a server managed by
              Mostaza Studio that runs our automations (n8n).
            </li>
            <li>
              <strong>Google Workspace:</strong> to store and deliver reports to
              the client.
            </li>
            <li>
              <strong>Artificial intelligence providers:</strong> to analyze
              metrics and draft the findings included in the reports.
            </li>
          </ul>
          <p>
            <strong>
              We never sell the data, and we never use it for advertising,
              targeting, or training our own models.
            </strong>
          </p>

          <h3>8. Storage and security</h3>
          <p>
            Access tokens are stored under restricted access, available only to
            the personnel who operate the tools. Of the metrics, we keep only a
            minimal summary: what is needed to build historical series in cases
            where the platform no longer allows querying that data after some
            time. Everything else is queried live against the API and is not
            retained.
          </p>

          <h3>9. Retention and deletion</h3>
          <p>
            We keep the information for as long as the commercial relationship
            with the client lasts. Once the relationship ends, or upon a
            deletion request, the data and associated tokens are deleted within
            a maximum of <strong>30 days</strong>. Instructions for requesting
            deletion are available at{" "}
            <a href="/eliminacion-de-datos">
              {company.siteLabel}/eliminacion-de-datos
            </a>
            .
          </p>

          <h3>10. Data subject rights</h3>
          <p>
            Under Colombian Law 1581 of 2012 and Decree 1377 of 2013, data
            subjects have the right to:
          </p>
          <ul>
            <li>Know what data we process and how we use it.</li>
            <li>Update and correct inaccurate or incomplete data.</li>
            <li>
              Request deletion where no legal or contractual duty requires us to
              keep it.
            </li>
            <li>Revoke the authorization granted for processing.</li>
            <li>
              File complaints with the Colombian Superintendence of Industry and
              Commerce.
            </li>
          </ul>
          <p>
            To exercise any of these rights, write to{" "}
            <a href={`mailto:${company.email}`}>{company.email}</a> stating the
            account or platform involved. We respond within a maximum of 15
            business days.
          </p>

          <h3>11. How to revoke access on each platform</h3>
          <p>
            Besides writing to us, you can remove our application&apos;s access
            directly from each platform&apos;s settings. The token stops working
            immediately:
          </p>
          <RevokeList lang="en" />

          <h3>12. Google and YouTube API Services</h3>
          <p>
            Our tools use YouTube API Services to read metrics from our
            clients&apos; channels. By authorizing the connection you also agree
            to the{" "}
            <a
              href="https://www.youtube.com/t/terms"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube Terms of Service
            </a>
            , and Google&apos;s handling of information is governed by the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </a>
            .
          </p>
          <p>{GOOGLE_LIMITED_USE}</p>
          <p>
            You can revoke our application&apos;s access to your Google data at
            any time at{" "}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://myaccount.google.com/permissions
            </a>
            .
          </p>

          <h3>13. Changes to this policy</h3>
          <p>
            We may update this policy to reflect changes in our services or in
            platform requirements. The current version is always published on
            this page, along with its last updated date.
          </p>

          <h3>14. Contact</h3>
          <p>
            {company.name} — {company.country}
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
            <a href={company.site}>{company.siteLabel}</a>
          </p>
          <p>Last updated: {legal.updatedAt.en}.</p>
        </LangBlock>
      </LegalBody>
    </>
  );
}
