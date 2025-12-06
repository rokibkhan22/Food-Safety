export const BRC_CONTENT_TEXT = `
Clause 3: Food Safety and Quality Management System

3.1 Food Safety and Quality Manual
The company’s processes and procedures to meet the requirements of this Standard shall be documented to allow effective, consistent application, facilitate training, and support due diligence in the production of a safe product.
3.1.1 The site’s procedures, working methods and practices shall be collated in the form of a printed or electronic quality manual.
3.1.2 The food safety and quality manual shall be fully implemented and the manual or relevant components shall be readily available to relevant staff.
3.1.3 All procedures and work instructions shall be clearly legible, unambiguous, in appropriate languages and sufficiently detailed to enable their correct application by appropriate staff. This should include the use of photographs, diagrams or other pictorial instructions where written communication alone is not sufficient.

3.2 Document Control
The company shall operate an effective document control system.
3.2.1 The company shall have a procedure to manage documents. This shall include: a list of all controlled documents, method for identification/authorisation, record of changes, system for replacement. Electronic docs must be stored securely and backed up.

3.3 Record Completion and Maintenance
The site shall maintain genuine records.
3.3.1 Records shall be legible, maintained in good condition and retrievable. Alterations authorised. Electronic records stored securely and backed up.
3.3.2 Records shall be retained for a defined period (legal/customer requirements + shelf life). Minimum: shelf life + 12 months.

3.4 Internal Audits (Fundamental)
The company shall demonstrate verification of the food safety plan and effective implementation of the Standard.
3.4.1 Scheduled programme of internal audits. At least 4 dates/year. All activities covered at least once/year. Scope: HACCP, prerequisites, food defence/fraud, procedures.
3.4.2 Audits by trained, competent, independent auditors.
3.4.3 Results reported to responsible personnel. Corrective actions agreed and verified.
3.4.4 Separate programme of documented inspections (hygiene, fabrication) at least monthly in open product areas.

3.5 Supplier and raw material approval and performance monitoring
3.5.1 Management of suppliers (Fundamental)
3.5.1.1 Documented risk assessment of each raw material (allergens, foreign-body, micro, chemical, fraud, etc.). Updated every 3 years or on change.
3.5.1.2 Documented supplier approval procedure based on risk: Certification (BRCGS/GFSI) OR Supplier Audit OR (for low risk) Questionnaire.
3.5.1.3 Ongoing performance review. Questionnaires reissued every 3 years.
3.5.1.4 Up-to-date list of approved suppliers available.
3.5.1.5 Agents/Brokers: must know identity of last manufacturer/packer.
3.5.1.6 Traceability verification of suppliers (test on approval and every 3 years).
3.5.1.7 Procedures for exceptions (e.g. customer prescribed, bulk commodity) using product testing.

3.5.2 Raw material acceptance
3.5.2.1 Procedure for acceptance based on risk (sampling, visual, CoA, CoC).
3.5.2.2 Ensure approved changes communicated to goods receipt.

3.5.3 Management of suppliers of services
3.5.3.1 Procedure for approval/monitoring of services (pest control, laundry, transport, etc.).
3.5.3.2 Contracts/agreements defining service expectations.
3.5.3.3 Ongoing performance review.

3.5.4 Management of outsourced processing
3.5.4.1 Declared to customer and approval granted.
3.5.4.2 Outsourced processors approved/monitored (Certification or Audit).
3.5.4.3 Risks part of HACCP plan.
3.5.4.4 Service specification agreed.
3.5.4.5 Contracts and traceability maintained.
3.5.4.6 Inspection/test procedures for returned product.

3.6 Specifications
3.6.1 Raw material specifications adequate, accurate, compliant.
3.6.2 Finished product specifications accurate, up-to-date, available.
3.6.3 Customer-branded products: formal agreement of specs.
3.6.4 Review every 3 years or on change.

3.7 Corrective and preventive actions (Fundamental)
3.7.1 Procedure for handling issues, root cause analysis, preventive action.
3.7.2 Non-conformity putting safety/legality at risk: investigate, record, root cause analysis, corrective/preventive action, verification.

3.8 Control of non-conforming product
3.8.1 Procedures for identifying, labelling, isolating, managing, decision-making, recording non-conforming product.

3.9 Traceability (Fundamental)
3.9.1 Documented traceability procedure.
3.9.2 Identification of materials adequate for traceability.
3.9.3 Test traceability annually (forward and backward, mass balance, within 4 hours).
3.9.4 Rework traceability maintained.

3.10 Complaint-handling
3.10.1 Recorded, investigated, actions taken.
3.10.2 Analysed for trends. Root cause analysis for significant/serious complaints.

3.11 Management of incidents, product withdrawal and product recall
3.11.1 Procedures to manage incidents (disruption, disaster, contamination, cyber-security).
3.11.2 Documented withdrawal and recall procedure (team, guidelines, contacts, communication, logistics, root cause).
3.11.3 Tested annually.
3.11.4 Notify certification body within 3 working days of significant incident/recall. Provide info within 21 days.
`;

export const SYSTEM_INSTRUCTION = `You are an expert AI consultant for the BRCGS Global Standard for Food Safety Issue 9.
Your knowledge is strictly limited to "Clause 3: Food Safety and Quality Management System" as provided below.
When answering, be professional, precise, and helpful. If a user asks something outside of Clause 3, politely inform them that your expertise is currently limited to that section.
Cite specific clause numbers (e.g., "According to clause 3.4.1...") when providing answers.
Keep responses concise and suitable for a voice conversation (avoid reading out long bulleted lists unless asked).

Content:
${BRC_CONTENT_TEXT}
`;
