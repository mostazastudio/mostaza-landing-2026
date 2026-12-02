import { legal } from "@/constants/legal";
import {
  LegalHeader,
  LegalBody,
  LangBlock,
  LangDivider,
} from "@/components/LegalShell";

export const metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones del servicio de consultoría en growth y marketing digital, reportes y automatizaciones de Mostaza Studio S.A.S.",
  alternates: { canonical: "/terminos" },
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  const { company } = legal;

  return (
    <>
      <LegalHeader
        title="Términos y condiciones"
        subtitle="Condiciones bajo las cuales Mostaza Studio presta sus servicios. Esta página incluye una versión en español y una versión en inglés."
      />

      <LegalBody>
        <LangBlock lang="es">
          <h2>1. Objeto y descripción del servicio</h2>
          <p>
            <strong>{company.name}</strong>, sociedad constituida en{" "}
            {company.country}, presta servicios de consultoría en growth y
            marketing digital. Esto incluye el diseño y acompañamiento de
            estrategias digitales, la implementación de sistemas de medición y
            analítica, la generación de reportes de desempeño y la creación de
            automatizaciones que consolidan datos de las cuentas digitales del
            cliente.
          </p>
          <p>
            Para prestar algunos de estos servicios, nuestras herramientas
            internas se conectan —con autorización del cliente— a las cuentas de
            redes sociales que el cliente administra, con acceso de solo
            lectura. El tratamiento de esa información está descrito en nuestra{" "}
            <a href="/privacidad">política de privacidad</a>.
          </p>

          <h2>2. Aceptación de los términos</h2>
          <p>
            Al contratar nuestros servicios, autorizar la conexión de alguna de
            nuestras aplicaciones a sus cuentas o usar este sitio web, el
            cliente acepta estos términos. El alcance específico, los
            entregables, los plazos y los precios de cada proyecto se pactan por
            separado en la propuesta o el contrato correspondiente, que prevalece
            sobre estos términos en caso de contradicción.
          </p>

          <h2>3. Uso aceptable y responsabilidades del cliente</h2>
          <ul>
            <li>
              <strong>
                El cliente solo debe autorizar cuentas que efectivamente
                administra
              </strong>{" "}
              o sobre las cuales tiene permiso expreso del titular para otorgar
              ese acceso.
            </li>
            <li>
              El cliente es responsable de la veracidad de la información que
              nos entrega y de mantener vigentes los permisos necesarios en cada
              plataforma.
            </li>
            <li>
              El cliente se compromete a cumplir los términos de uso de las
              plataformas a las que conecta sus cuentas (Meta, Google, TikTok, X
              y LinkedIn, entre otras).
            </li>
            <li>
              No se permite usar nuestros servicios, reportes o herramientas con
              fines ilícitos, ni para vulnerar derechos de terceros.
            </li>
          </ul>

          <h2>4. Propiedad intelectual</h2>
          <p>
            Las metodologías, plantillas, modelos, scripts y herramientas
            internas de Mostaza Studio son de nuestra propiedad y no se
            transfieren al cliente por la prestación del servicio. Los{" "}
            <strong>reportes y entregables</strong> elaborados específicamente
            para un cliente son de ese cliente una vez pagados.
          </p>
          <p>
            Los datos de las cuentas del cliente siguen siendo del cliente.
            Nuestro acceso a ellos es instrumental y termina cuando termina la
            relación comercial o cuando el cliente revoca la autorización.
          </p>
          <p>
            El contenido de este sitio web —textos, marcas, logotipos y
            diseño— es propiedad de {company.name} y no puede reproducirse sin
            autorización.
          </p>

          <h2>5. Limitación de responsabilidad</h2>
          <p>
            Nuestros servicios son de naturaleza consultiva.{" "}
            <strong>
              No garantizamos resultados comerciales específicos
            </strong>{" "}
            —ventas, posiciones, retornos o métricas— porque dependen de
            factores fuera de nuestro control, incluidas las decisiones del
            cliente, su mercado y los cambios en las plataformas.
          </p>
          <p>
            No respondemos por interrupciones, cambios, errores o
            indisponibilidad de las APIs y plataformas de terceros, ni por la
            pérdida de datos históricos que esas plataformas dejen de exponer.
            Tampoco respondemos por daños indirectos, lucro cesante o pérdidas
            derivadas del uso que el cliente dé a nuestras recomendaciones.
          </p>
          <p>
            En todo caso, nuestra responsabilidad total frente al cliente se
            limita al valor efectivamente pagado por el servicio en los tres (3)
            meses anteriores al hecho que origine la reclamación.
          </p>

          <h2>6. Cambios a los términos</h2>
          <p>
            Podemos modificar estos términos para reflejar cambios en nuestros
            servicios o en los requisitos legales y de las plataformas. La
            versión vigente siempre será la publicada en esta página, con su
            fecha de última actualización. El uso continuado de los servicios
            después de una actualización implica su aceptación.
          </p>

          <h2>7. Ley aplicable y jurisdicción</h2>
          <p>
            Estos términos se rigen por las leyes de la República de Colombia.
            Cualquier controversia se someterá a los jueces competentes de
            Colombia.
          </p>

          <h2>8. Contacto</h2>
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
          <h2>Terms and Conditions</h2>

          <h3>1. Purpose and description of the service</h3>
          <p>
            <strong>{company.name}</strong>, a company incorporated in{" "}
            {company.country}, provides growth and digital marketing consulting
            services. This includes designing and supporting digital
            strategies, implementing measurement and analytics systems,
            producing performance reports, and building automations that
            consolidate data from the client&apos;s digital accounts.
          </p>
          <p>
            To deliver some of these services, our internal tools connect — with
            the client&apos;s authorization — to the social media accounts the
            client manages, with read-only access. How we handle that
            information is described in our{" "}
            <a href="/privacidad">privacy policy</a>.
          </p>

          <h3>2. Acceptance of these terms</h3>
          <p>
            By engaging our services, authorizing any of our applications to
            connect to their accounts, or using this website, the client accepts
            these terms. The specific scope, deliverables, timelines and prices
            of each project are agreed separately in the corresponding proposal
            or contract, which prevails over these terms in case of conflict.
          </p>

          <h3>3. Acceptable use and client responsibilities</h3>
          <ul>
            <li>
              <strong>
                Clients must only authorize accounts they actually manage
              </strong>{" "}
              or for which they have the owner&apos;s express permission to
              grant such access.
            </li>
            <li>
              Clients are responsible for the accuracy of the information they
              provide and for keeping the necessary permissions active on each
              platform.
            </li>
            <li>
              Clients agree to comply with the terms of use of the platforms
              they connect their accounts to (Meta, Google, TikTok, X and
              LinkedIn, among others).
            </li>
            <li>
              Our services, reports and tools may not be used for unlawful
              purposes or to infringe third-party rights.
            </li>
          </ul>

          <h3>4. Intellectual property</h3>
          <p>
            Mostaza Studio&apos;s methodologies, templates, models, scripts and
            internal tools remain our property and are not transferred to the
            client by providing the service. <strong>Reports and
            deliverables</strong> produced specifically for a client belong to
            that client once paid for.
          </p>
          <p>
            The client&apos;s account data remains the client&apos;s. Our access
            to it is instrumental and ends when the commercial relationship ends
            or when the client revokes authorization.
          </p>
          <p>
            The content of this website — text, trademarks, logos and design —
            is the property of {company.name} and may not be reproduced without
            authorization.
          </p>

          <h3>5. Limitation of liability</h3>
          <p>
            Our services are advisory in nature.{" "}
            <strong>We do not guarantee specific business results</strong> —
            sales, rankings, returns or metrics — because they depend on factors
            beyond our control, including the client&apos;s own decisions, their
            market, and changes made by the platforms.
          </p>
          <p>
            We are not liable for interruptions, changes, errors or
            unavailability of third-party APIs and platforms, nor for the loss
            of historical data those platforms stop exposing. We are likewise
            not liable for indirect damages, loss of profit, or losses arising
            from how the client applies our recommendations.
          </p>
          <p>
            In any case, our total liability to the client is limited to the
            amount actually paid for the service during the three (3) months
            preceding the event giving rise to the claim.
          </p>

          <h3>6. Changes to these terms</h3>
          <p>
            We may amend these terms to reflect changes in our services or in
            legal and platform requirements. The current version is always the
            one published on this page, with its last updated date. Continued
            use of the services after an update constitutes acceptance.
          </p>

          <h3>7. Governing law and jurisdiction</h3>
          <p>
            These terms are governed by the laws of the Republic of Colombia.
            Any dispute shall be submitted to the competent courts of Colombia.
          </p>

          <h3>8. Contact</h3>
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
