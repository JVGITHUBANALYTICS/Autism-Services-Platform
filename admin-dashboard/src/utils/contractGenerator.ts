import type { ServiceRequest, Quote } from '../types';
import { formatCurrency } from './helpers';

interface ContractStrings {
  title: string;
  subtitle: string;
  contractNumber: string;
  effectiveDate: string;
  parties: string;
  client: string;
  clientDesc: string;
  contractor: string;
  contractorDesc: string;
  scopeOfWork: string;
  serviceTitle: string;
  serviceCategory: string;
  serviceDescription: string;
  serviceAddress: string;
  estimatedDuration: string;
  compensation: string;
  agreedAmount: string;
  laborCost: string;
  materialsCost: string;
  materialsProvided: string;
  proposedStartDate: string;
  warranty: string;
  warrantyDays: string;
  paymentSchedule: string;
  payScheduleOnCompletion: string;
  payScheduleHalfUpfront: string;
  payScheduleMilestone: string;
  paymentTerms: string;
  paymentTermsText: string;
  termsAndConditions: string;
  term1Title: string;
  term1Text: string;
  term2Title: string;
  term2Text: string;
  term3Title: string;
  term3Text: string;
  term4Title: string;
  term4Text: string;
  term5Title: string;
  term5Text: string;
  term6Title: string;
  term6Text: string;
  term7Title: string;
  term7Text: string;
  signatures: string;
  clientSignature: string;
  contractorSignature: string;
  date: string;
  printedName: string;
  generatedNotice: string;
  printButton: string;
}

const strings: Record<string, ContractStrings> = {
  en: {
    title: 'SERVICE CONTRACT',
    subtitle: 'EnrichPath Portal — Service Agreement',
    contractNumber: 'Contract Number',
    effectiveDate: 'Effective Date',
    parties: 'PARTIES',
    client: 'CLIENT (Parent/Guardian)',
    clientDesc: 'hereinafter referred to as "Client"',
    contractor: 'PROVIDER (Enrichment Specialist)',
    contractorDesc: 'hereinafter referred to as "Contractor"',
    scopeOfWork: 'SCOPE OF WORK',
    serviceTitle: 'Service Title',
    serviceCategory: 'Service Category',
    serviceDescription: 'Session Activities Description',
    serviceAddress: 'Service Address',
    estimatedDuration: 'Estimated Duration',
    compensation: 'COMPENSATION',
    agreedAmount: 'Agreed Amount',
    laborCost: 'Service Fee',
    materialsCost: 'Supplies Cost',
    materialsProvided: 'Supplies Provided',
    proposedStartDate: 'Proposed Start Date',
    warranty: 'Warranty',
    warrantyDays: 'days',
    paymentSchedule: 'Payment Schedule',
    payScheduleOnCompletion: 'Full payment upon completion',
    payScheduleHalfUpfront: '50% upfront, 50% upon completion',
    payScheduleMilestone: 'Milestone-based payments',
    paymentTerms: 'Payment Terms',
    paymentTermsText: 'Payment shall be processed through the EnrichPath Portal upon satisfactory completion of session and submission of evidence by the Contractor. The Client agrees to review submitted evidence and process payment within a reasonable timeframe.',
    termsAndConditions: 'TERMS AND CONDITIONS',
    term1Title: '1. Delivery of Services',
    term1Text: 'The Contractor agrees to perform the services described above in a professional and workmanlike manner, in accordance with all applicable laws, regulations, and industry standards.',
    term2Title: '2. Timeline',
    term2Text: 'The Contractor shall complete the session within the estimated duration specified above, unless otherwise agreed upon in writing by both parties. Any delays must be communicated promptly to the Client.',
    term3Title: '3. Supplies and Materials',
    term3Text: 'Unless otherwise specified, the Contractor shall provide all necessary supplies and materials required to complete the session. All materials used shall be of good quality and fit for purpose.',
    term4Title: '4. Session Summary',
    term4Text: 'Upon completion of the session, the Contractor shall submit session notes, photos, and activity documentation, and any relevant documentation through the EnrichPath Portal for Client review and approval.',
    term5Title: '5. Warranty',
    term5Text: 'The Contractor warrants that all services provided shall be free from issues with service delivery for the warranty period specified above from the date of completion. Any issues discovered within this period shall be remedied at no additional cost to the Client.',
    term6Title: '6. Liability and Insurance',
    term6Text: 'The Contractor shall maintain adequate liability insurance throughout the duration of this contract. The Contractor assumes responsibility for any damages caused to the Client\'s property during the delivery of services.',
    term7Title: '7. Cancellation',
    term7Text: 'Either party may cancel this agreement with written notice through the EnrichPath Portal. If the Client cancels after session has begun, the Client agrees to compensate the Contractor for session completed to date.',
    signatures: 'SIGNATURES',
    clientSignature: 'Client Signature',
    contractorSignature: 'Contractor Signature',
    date: 'Date',
    printedName: 'Printed Name',
    generatedNotice: 'This contract was generated through the EnrichPath Portal. Both parties acknowledge and agree to the terms described above by approving the quoted scope of work on the platform.',
    printButton: 'Print / Save as PDF',
  },
  es: {
    title: 'CONTRATO DE SERVICIO',
    subtitle: 'Portal EnrichPath — Acuerdo de Servicio',
    contractNumber: 'Número de Contrato',
    effectiveDate: 'Fecha Efectiva',
    parties: 'PARTES',
    client: 'CLIENTE (Padre/Tutor)',
    clientDesc: 'en adelante referido como "Cliente"',
    contractor: 'CONTRATISTA (Proveedor de Servicios)',
    contractorDesc: 'en adelante referido como "Contratista"',
    scopeOfWork: 'ALCANCE DEL TRABAJO',
    serviceTitle: 'Título del Servicio',
    serviceCategory: 'Categoría del Servicio',
    serviceDescription: 'Descripción de Actividades de Sesión',
    serviceAddress: 'Dirección del Servicio',
    estimatedDuration: 'Duración Estimada',
    compensation: 'COMPENSACIÓN',
    agreedAmount: 'Monto Acordado',
    laborCost: 'Tarifa de Servicio',
    materialsCost: 'Costo de Suministros',
    materialsProvided: 'Materiales Provistos',
    proposedStartDate: 'Fecha de Inicio Propuesta',
    warranty: 'Garantía',
    warrantyDays: 'días',
    paymentSchedule: 'Calendario de Pago',
    payScheduleOnCompletion: 'Pago total al completar',
    payScheduleHalfUpfront: '50% por adelantado, 50% al completar',
    payScheduleMilestone: 'Pagos por hitos',
    paymentTerms: 'Términos de Pago',
    paymentTermsText: 'El pago se procesará a través del Portal EnrichPath una vez completado satisfactoriamente el trabajo y la presentación de evidencia por parte del Contratista. El Cliente acepta revisar la evidencia presentada y procesar el pago dentro de un plazo razonable.',
    termsAndConditions: 'TÉRMINOS Y CONDICIONES',
    term1Title: '1. Prestación de Servicios',
    term1Text: 'El Contratista se compromete a realizar los servicios descritos anteriormente de manera profesional y competente, de acuerdo con todas las leyes, regulaciones y estándares de la industria aplicables.',
    term2Title: '2. Plazo',
    term2Text: 'El Contratista deberá completar la sesión dentro de la duración estimada especificada anteriormente, a menos que ambas partes acuerden por escrito lo contrario. Cualquier retraso deberá comunicarse de inmediato al Cliente.',
    term3Title: '3. Suministros y Materiales',
    term3Text: 'A menos que se especifique lo contrario, el Contratista proporcionará todos los suministros y materiales necesarios para completar la sesión. Todos los materiales utilizados serán de buena calidad y aptos para su propósito.',
    term4Title: '4. Resumen de Sesión',
    term4Text: 'Al completar la sesión, el Contratista deberá presentar notas de sesión, fotos y documentación de actividades y cualquier documentación relevante a través del Portal EnrichPath para la revisión y aprobación del Cliente.',
    term5Title: '5. Garantía',
    term5Text: 'El Contratista garantiza que todo el servicios prestados estará libre de problemas con la prestación del servicio por el período de garantía especificado anteriormente a partir de la fecha de finalización. Cualquier defecto descubierto dentro de este período será remediado sin costo adicional para el Cliente.',
    term6Title: '6. Responsabilidad y Seguro',
    term6Text: 'El Contratista deberá mantener un seguro de responsabilidad adecuado durante toda la duración de este contrato. El Contratista asume la responsabilidad por cualquier daño causado a la propiedad del Cliente durante la prestación de servicios.',
    term7Title: '7. Cancelación',
    term7Text: 'Cualquiera de las partes puede cancelar este acuerdo con notificación por escrito a través del Portal EnrichPath. Si el Cliente cancela después de que el sesión haya comenzado, el Cliente acepta compensar al Contratista por el sesión completada hasta la fecha.',
    signatures: 'FIRMAS',
    clientSignature: 'Firma del Cliente',
    contractorSignature: 'Firma del Contratista',
    date: 'Fecha',
    printedName: 'Nombre Impreso',
    generatedNotice: 'Este contrato fue generado a través del Portal EnrichPath. Ambas partes reconocen y aceptan los términos descritos anteriormente al aprobar el alcance del trabajo cotizado en la plataforma.',
    printButton: 'Imprimir / Guardar como PDF',
  },
};

export function generateContractDocument(
  request: ServiceRequest,
  approvedQuote: Quote,
  language: string,
  t: (key: string) => string
): void {
  const s = strings[language] || strings.en;
  const effectiveDate = new Date(approvedQuote.submittedAt).toLocaleDateString(
    language === 'es' ? 'es-ES' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );
  const serviceTitle = request.titleKey ? t(request.titleKey) : request.title;
  const serviceDesc = request.descriptionKey ? t(request.descriptionKey) : request.description;
  const categoryLabel = t(`category.${request.category}`);

  const html = `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <title>${s.title} — ${request.id}</title>
  <style>
    @page { margin: 1in; size: letter; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: #1a1a1a;
      line-height: 1.6;
      padding: 40px;
      max-width: 850px;
      margin: 0 auto;
      background: #fff;
    }
    .print-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 24px;
      background: #0d9488;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      z-index: 100;
    }
    .print-btn:hover { background: #0f766e; }
    @media print {
      .print-btn { display: none; }
      body { padding: 0; }
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #0d9488;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .header h1 {
      font-size: 28px;
      font-weight: 700;
      color: #0d9488;
      letter-spacing: 3px;
      margin-bottom: 4px;
    }
    .header p {
      font-size: 13px;
      color: #666;
    }
    .meta-row {
      display: flex;
      justify-content: space-between;
      background: #f0fdfa;
      border: 1px solid #ccfbf1;
      border-radius: 8px;
      padding: 14px 20px;
      margin-bottom: 28px;
      font-size: 14px;
    }
    .meta-row span { color: #555; }
    .meta-row strong { color: #0d9488; }
    .section {
      margin-bottom: 24px;
    }
    .section-title {
      font-size: 15px;
      font-weight: 700;
      color: #0d9488;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      border-bottom: 2px solid #e5e7eb;
      padding-bottom: 6px;
      margin-bottom: 14px;
    }
    .party-box {
      background: #fafafa;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 14px 18px;
      margin-bottom: 10px;
    }
    .party-box .role {
      font-size: 12px;
      font-weight: 600;
      color: #0d9488;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 2px;
    }
    .party-box .name {
      font-size: 16px;
      font-weight: 600;
      color: #1a1a1a;
    }
    .party-box .desc {
      font-size: 12px;
      color: #888;
      font-style: italic;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 12px;
    }
    .detail-item {
      background: #fafafa;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 10px 14px;
    }
    .detail-item .label {
      font-size: 11px;
      font-weight: 600;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .detail-item .value {
      font-size: 14px;
      font-weight: 500;
      color: #1a1a1a;
      margin-top: 2px;
    }
    .detail-full {
      background: #fafafa;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 10px 14px;
      margin-bottom: 12px;
    }
    .detail-full .label {
      font-size: 11px;
      font-weight: 600;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .detail-full .value {
      font-size: 14px;
      color: #1a1a1a;
      margin-top: 4px;
    }
    .amount-box {
      background: #f0fdfa;
      border: 2px solid #0d9488;
      border-radius: 8px;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .amount-box .label {
      font-size: 14px;
      font-weight: 600;
      color: #555;
    }
    .amount-box .amount {
      font-size: 24px;
      font-weight: 700;
      color: #0d9488;
    }
    .term {
      margin-bottom: 14px;
    }
    .term h4 {
      font-size: 13px;
      font-weight: 700;
      color: #333;
      margin-bottom: 3px;
    }
    .term p {
      font-size: 13px;
      color: #555;
      text-align: justify;
    }
    .signatures-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      margin-top: 20px;
    }
    .sig-block {
      padding-top: 10px;
    }
    .sig-line {
      border-bottom: 1px solid #333;
      height: 50px;
      margin-bottom: 6px;
    }
    .sig-label {
      font-size: 12px;
      color: #888;
      margin-bottom: 14px;
    }
    .notice {
      margin-top: 30px;
      padding: 14px 18px;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      font-size: 12px;
      color: #888;
      text-align: center;
      font-style: italic;
    }
    .page-break { page-break-before: always; }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">${s.printButton}</button>

  <!-- Header -->
  <div class="header">
    <h1>${s.title}</h1>
    <p>${s.subtitle}</p>
  </div>

  <!-- Contract Meta -->
  <div class="meta-row">
    <span>${s.contractNumber}: <strong>${request.id}</strong></span>
    <span>${s.effectiveDate}: <strong>${effectiveDate}</strong></span>
  </div>

  <!-- Parties -->
  <div class="section">
    <div class="section-title">${s.parties}</div>
    <div class="party-box">
      <div class="role">${s.client}</div>
      <div class="name">${request.parentName}</div>
      <div class="desc">${s.clientDesc}</div>
    </div>
    <div class="party-box">
      <div class="role">${s.contractor}</div>
      <div class="name">${approvedQuote.providerName}</div>
      <div class="desc">${s.contractorDesc}</div>
    </div>
  </div>

  <!-- Scope of Work -->
  <div class="section">
    <div class="section-title">${s.scopeOfWork}</div>
    <div class="detail-grid">
      <div class="detail-item">
        <div class="label">${s.serviceTitle}</div>
        <div class="value">${serviceTitle}</div>
      </div>
      <div class="detail-item">
        <div class="label">${s.serviceCategory}</div>
        <div class="value">${categoryLabel}</div>
      </div>
    </div>
    <div class="detail-full">
      <div class="label">${s.serviceDescription}</div>
      <div class="value">${serviceDesc}</div>
    </div>
    <div class="detail-full">
      <div class="label">${s.serviceAddress}</div>
      <div class="value">${request.address}</div>
    </div>
    <div class="detail-grid">
      <div class="detail-item">
        <div class="label">${s.estimatedDuration}</div>
        <div class="value">${"1-2 hours"}</div>
      </div>
      <div class="detail-item">
        <div class="label">${s.proposedStartDate}</div>
        <div class="value">${approvedQuote.proposedDateTime ? new Date(approvedQuote.proposedDateTime).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'}</div>
      </div>
    </div>
    <div class="detail-full">
      <div class="label">${s.scopeOfWork}</div>
      <div class="value">${approvedQuote.notes}</div>
    </div>
    ${approvedQuote.suppliesNeeded ? `<div class="detail-full">
      <div class="label">${s.materialsProvided}</div>
      <div class="value">${approvedQuote.suppliesNeeded}</div>
    </div>` : ''}
  </div>

  <!-- Compensation -->
  <div class="section">
    <div class="section-title">${s.compensation}</div>
    <div class="amount-box">
      <div class="label">${s.agreedAmount}</div>
      <div class="amount">${formatCurrency(approvedQuote.amount)}</div>
    </div>
    <div class="detail-grid">
      <div class="detail-item">
        <div class="label">${s.laborCost}</div>
        <div class="value">${formatCurrency(approvedQuote.amount * 0.7)}</div>
      </div>
      <div class="detail-item">
        <div class="label">${s.materialsCost}</div>
        <div class="value">${formatCurrency(approvedQuote.amount * 0.3)}</div>
      </div>
    </div>
    <div class="detail-grid">
      <div class="detail-item">
        <div class="label">${s.warranty}</div>
        <div class="value">${30} ${s.warrantyDays}</div>
      </div>
      <div class="detail-item">
        <div class="label">${s.paymentSchedule}</div>
        <div class="value">${"on_completion" === 'on_completion' ? s.payScheduleOnCompletion : "on_completion" === 'half_upfront' ? s.payScheduleHalfUpfront : s.payScheduleMilestone}</div>
      </div>
    </div>
    <div class="detail-full">
      <div class="label">${s.paymentTerms}</div>
      <div class="value">${s.paymentTermsText}</div>
    </div>
  </div>

  <!-- Terms and Conditions -->
  <div class="section">
    <div class="section-title">${s.termsAndConditions}</div>
    <div class="term"><h4>${s.term1Title}</h4><p>${s.term1Text}</p></div>
    <div class="term"><h4>${s.term2Title}</h4><p>${s.term2Text}</p></div>
    <div class="term"><h4>${s.term3Title}</h4><p>${s.term3Text}</p></div>
    <div class="term"><h4>${s.term4Title}</h4><p>${s.term4Text}</p></div>
    <div class="term"><h4>${s.term5Title}</h4><p>${s.term5Text}</p></div>
    <div class="term"><h4>${s.term6Title}</h4><p>${s.term6Text}</p></div>
    <div class="term"><h4>${s.term7Title}</h4><p>${s.term7Text}</p></div>
  </div>

  <!-- Signatures -->
  <div class="section">
    <div class="section-title">${s.signatures}</div>
    <div class="signatures-grid">
      <div class="sig-block">
        <div class="sig-line"></div>
        <div class="sig-label">${s.clientSignature}</div>
        <div class="sig-line"></div>
        <div class="sig-label">${s.printedName}: ${request.parentName}</div>
        <div class="sig-line"></div>
        <div class="sig-label">${s.date}</div>
      </div>
      <div class="sig-block">
        <div class="sig-line"></div>
        <div class="sig-label">${s.contractorSignature}</div>
        <div class="sig-line"></div>
        <div class="sig-label">${s.printedName}: ${approvedQuote.providerName}</div>
        <div class="sig-line"></div>
        <div class="sig-label">${s.date}</div>
      </div>
    </div>
  </div>

  <div class="notice">${s.generatedNotice}</div>
</body>
</html>`;

  const newWindow = window.open('', '_blank');
  if (newWindow) {
    newWindow.document.write(html);
    newWindow.document.close();
  }
}
