export interface Certification {
  id: string;
  name: string;
  shortName: string;
  issuingBody: string;
  scope: string;
  description: string;
  validFrom: string;
  validUntil: string;
  certificateNumber: string;
  hasPdf: boolean;
}

export const certifications: Certification[] = [
  {
    id: 'fda-510k',
    name: 'US FDA 510(k) Clearance',
    shortName: 'FDA 510(k)',
    issuingBody: 'U.S. Food and Drug Administration (FDA)',
    scope: 'IV Cannulas, Infusion Sets, Surgical Blades — Class II Medical Devices',
    description:
      'Substantial equivalence clearance confirming product safety and effectiveness for US market entry. Covers our core disposable device product lines.',
    validFrom: '2018-03-15',
    validUntil: '2028-03-14',
    certificateNumber: 'K182547',
    hasPdf: true,
  },
  {
    id: 'ce-mdr',
    name: 'CE Mark — EU Medical Device Regulation',
    shortName: 'CE Marked',
    issuingBody: 'Notified Body: TÜV SÜD Product Service GmbH (NB 0123)',
    scope: 'Full product portfolio — Class I, IIa, and IIb Medical Devices per EU MDR 2017/745',
    description:
      'European conformity marking demonstrating compliance with EU MDR 2017/745. Authorises sale across all 27 EU member states plus Norway, Iceland, and Liechtenstein.',
    validFrom: '2021-05-26',
    validUntil: '2026-05-25',
    certificateNumber: 'CE-2021-MDR-04821',
    hasPdf: true,
  },
  {
    id: 'iso-13485',
    name: 'ISO 13485:2016 Quality Management System',
    shortName: 'ISO 13485',
    issuingBody: 'Bureau Veritas Certification',
    scope: 'Design, Manufacture, and Distribution of Disposable Medical Devices',
    description:
      'International standard specifying requirements for a quality management system specific to medical devices. Demonstrates consistent ability to provide medical devices that meet regulatory requirements.',
    validFrom: '2020-09-01',
    validUntil: '2026-08-31',
    certificateNumber: 'BVC-ISO-13485-2020-IN-0441',
    hasPdf: true,
  },
  {
    id: 'cdsco',
    name: 'CDSCO Manufacturing Licence',
    shortName: 'CDSCO Approved',
    issuingBody: 'Central Drugs Standard Control Organisation (CDSCO), India',
    scope: 'Class A, B, and C Medical Devices — full domestic manufacturing approval',
    description:
      'Regulatory approval from India\'s national medical device regulatory body under the Medical Devices Rules 2017. Required for manufacturing and distribution within India.',
    validFrom: '2019-01-20',
    validUntil: '2026-01-19',
    certificateNumber: 'CDSCO/MD/MFG/2019/0887',
    hasPdf: true,
  },
];
