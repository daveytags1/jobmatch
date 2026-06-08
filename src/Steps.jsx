import React from 'react';

const VERIFIED_COMPANIES = [
  'Netflix, Inc.',
  'Warner Bros. Discovery, Inc.',
  'The Walt Disney Company',
  'Sony Pictures Entertainment',
  'Paramount Global',
  'NBCUniversal Media, LLC',
  'Amazon MGM Studios',
  'Apple TV+ / Apple Inc.',
  'Lionsgate Entertainment Corp.',
  'Fox Corporation',
];

export function AccountSetup({ formData, update, next }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">
          Create Secure Identity Node
        </h1>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="First Name"
            value={formData.firstName}
            onChange={(e) => update('firstName', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={(e) => update('lastName', e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm"
          />
        </div>
        <input
          type="email"
          placeholder="Personal Email"
          value={formData.email}
          onChange={(e) => update('email', e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm"
        />
        <input
          type="tel"
          placeholder="Cell Phone"
          value={formData.cellPhone}
          onChange={(e) => update('cellPhone', e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm font-mono"
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => update('password', e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm"
        />
      </div>
      <button
        onClick={next}
        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-lg text-sm transition-colors"
      >
        Initialize Privacy Shield
      </button>
    </div>
  );
}

export function PrivacyShield({
  formData,
  update,
  next,
  prev,
  companySearch,
  setCompanySearch,
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">
          Core Privacy Boundary
        </h1>
      </div>
      <div className="space-y-4">
        <select
          value={formData.currentEmployer}
          onChange={(e) => {
            const val = e.target.value;
            update('currentEmployer', val);
            setCompanySearch(val);
          }}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm font-medium"
        >
          <option value="">-- Select Your Verified Employer --</option>
          {VERIFIED_COMPANIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          <option value="Unlisted_Other">
            Other / My Employer is Not Listed
          </option>
        </select>

        {formData.currentEmployer &&
          formData.currentEmployer !== 'Unlisted_Other' && (
            <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-4 text-emerald-400 text-xs">
              🛡️{' '}
              <strong className="text-white">Hierarchy Shield Active:</strong>{' '}
              Profile hidden from corporate clusters linked to{' '}
              {formData.currentEmployer}.
            </div>
          )}

        {formData.currentEmployer === 'Unlisted_Other' && (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Type exact legal employer name..."
              value={companySearch === 'Unlisted_Other' ? '' : companySearch}
              onChange={(e) => setCompanySearch(e.target.value)}
              className="w-full bg-slate-950 border border-rose-900/50 rounded-lg px-4 py-2.5 text-white text-sm"
            />
            <div className="bg-rose-950/30 border border-rose-900/50 rounded-xl p-4 text-rose-400 text-xs">
              ⚠️ <strong className="text-white">Privacy Risk:</strong> Custom
              strings bypass corporate parent verification maps.
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-between space-x-4">
        <button
          onClick={prev}
          className="w-1/3 bg-slate-800 text-slate-300 py-2.5 rounded-lg text-sm"
        >
          Back
        </button>
        <button
          onClick={() => {
            if (formData.currentEmployer === 'Unlisted_Other') {
              update('currentEmployer', companySearch);
            }
            next();
          }}
          disabled={!companySearch}
          className={`w-2/3 font-semibold py-2.5 rounded-lg text-sm transition-colors ${
            !companySearch
              ? 'bg-slate-850 text-slate-500 cursor-not-allowed'
              : 'bg-emerald-600 text-white'
          }`}
        >
          Lock Parameters & Continue
        </button>
      </div>
    </div>
  );
}

export function LogisticsGates({ formData, update, next, prev }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">
          Delivery Parameters
        </h1>
      </div>
      <div className="space-y-5">
        <div className="flex justify-between text-xs uppercase text-slate-400">
          <span>Salary Floor</span>
          <span className="text-emerald-400 font-mono">
            ${formData.desiredSalaryMin.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min="80000"
          max="250000"
          step="5000"
          value={formData.desiredSalaryMin}
          onChange={(e) => update('desiredSalaryMin', parseInt(e.target.value))}
          className="w-full accent-emerald-500"
        />
        <div className="grid grid-cols-3 gap-3">
          {['Remote', 'Hybrid', 'On-site'].map((m) => (
            <button
              key={m}
              onClick={() => update('workModel', m)}
              className={`py-2 rounded-lg text-xs font-semibold ${
                formData.workModel === m
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950 text-slate-400'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-between space-x-4">
        <button
          onClick={prev}
          className="w-1/3 bg-slate-800 text-slate-300 py-2.5 rounded-lg text-sm"
        >
          Back
        </button>
        <button
          onClick={next}
          className="w-2/3 bg-emerald-600 text-white py-2.5 rounded-lg text-sm"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export function TechMatrix({ formData, update, prev }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Matrix Anchor</h1>
      </div>
      <select
        value={formData.education}
        onChange={(e) => update('education', e.target.value)}
        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white text-sm"
      >
        {['High School', "Bachelor's Degree", "Master's Degree"].map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>
      <div className="flex justify-between space-x-4">
        <button
          onClick={prev}
          className="w-1/3 bg-slate-800 text-slate-300 py-2.5 rounded-lg text-sm"
        >
          Back
        </button>
        <button
          onClick={() => alert('Activated!')}
          className="w-2/3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2.5 rounded-lg text-sm"
        >
          Publish Node
        </button>
      </div>
    </div>
  );
}
