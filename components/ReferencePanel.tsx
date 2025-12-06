import React from 'react';

const ReferencePanel: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-6 bg-white shadow-lg rounded-xl text-slate-700">
      <h1 className="text-3xl font-bold text-slate-800 mb-6 border-b pb-4">Clause 3: Food Safety & Quality</h1>
      
      <div className="prose prose-slate max-w-none">
        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.1 Food Safety and Quality Manual</h2>
        <p>The company’s processes and procedures to meet the requirements of this Standard shall be documented to allow effective, consistent application, facilitate training, and support due diligence in the production of a safe product.</p>
        
        <h3 className="text-lg font-medium text-teal-600 mt-4">3.1.1</h3>
        <p>The site’s procedures, working methods and practices shall be collated in the form of a printed or electronic quality manual.</p>
        
        <h3 className="text-lg font-medium text-teal-600 mt-4">3.1.2</h3>
        <p>The food safety and quality manual shall be fully implemented and the manual or relevant components shall be readily available to relevant staff.</p>
        
        <h3 className="text-lg font-medium text-teal-600 mt-4">3.1.3</h3>
        <p>All procedures and work instructions shall be clearly legible, unambiguous, in appropriate languages and sufficiently detailed.</p>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.2 Document Control</h2>
        <p>The company shall operate an effective document control system to ensure that only the correct versions of documents are available and in use.</p>
        <h3 className="text-lg font-medium text-teal-600 mt-4">3.2.1</h3>
        <p>Procedures to manage documents must include list of controlled docs, authorisation methods, record of changes, and replacement systems.</p>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.3 Record Completion and Maintenance</h2>
        <p>The site shall maintain genuine records to demonstrate the effective control of product safety, legality and quality.</p>
        <h3 className="text-lg font-medium text-teal-600 mt-4">3.3.1</h3>
        <p>Records shall be legible, maintained, and retrievable. Electronic records must be secure and backed up.</p>
        <h3 className="text-lg font-medium text-teal-600 mt-4">3.3.2</h3>
        <p>Records retained for shelf life + 12 months minimum.</p>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.4 Internal Audits (Fundamental)</h2>
        <p>The company shall demonstrate verification of the food safety plan and effective implementation of the Standard.</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>3.4.1</strong> Scheduled programme, at least 4 dates/year. Covers HACCP, prerequisites, food defence/fraud.</li>
            <li><strong>3.4.2</strong> Auditors must be trained, competent, independent.</li>
            <li><strong>3.4.3</strong> Reports identifying non-conformity. Corrective actions agreed and verified.</li>
            <li><strong>3.4.4</strong> Separate hygiene/fabrication inspections at least monthly.</li>
        </ul>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.5 Supplier & Raw Material Approval</h2>
        <p className="font-bold text-red-600 mb-2">Fundamental: 3.5.1 Management of suppliers</p>
        <p>Effective system to ensure risks from raw materials are understood and managed.</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>3.5.1.1</strong> Risk assessment for all raw materials updated every 3 years.</li>
            <li><strong>3.5.1.2</strong> Approval procedure: Certification (GFSI), Audit, or Questionnaire (low risk only).</li>
            <li><strong>3.5.1.3</strong> Ongoing performance review.</li>
            <li><strong>3.5.1.6</strong> Traceability verification of suppliers.</li>
        </ul>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.7 Corrective Actions (Fundamental)</h2>
        <p>Site must use info from issues (audits, complaints, recalls) to complete corrective actions and prevent recurrence.</p>
        <p><strong>3.7.2</strong> Root cause analysis required for non-conformities placing safety/legality at risk.</p>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.9 Traceability (Fundamental)</h2>
        <p>Site shall be able to trace all raw material product lots from suppliers through processing to dispatch.</p>
        <p><strong>3.9.3</strong> Test traceability annually (max 4 hours duration, mass balance check).</p>

        <h2 className="text-xl font-semibold text-blue-700 mt-6">3.11 Incidents & Recall</h2>
        <p><strong>3.11.1</strong> Procedures to report and manage incidents (fire, flood, contamination).</p>
        <p><strong>3.11.2</strong> Documented withdrawal and recall procedure.</p>
        <p><strong>3.11.3</strong> Tested annually.</p>
        <p><strong>3.11.4</strong> Notify certification body within 3 working days of significant incident.</p>
      </div>
    </div>
  );
};

export default ReferencePanel;