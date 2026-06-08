import React, { useState, useEffect } from 'react';

const VERIFIED_COMPANIES = [
  'Amazon MGM Studios',
  'Apple TV+ / Apple Inc.',
  'Fox Corporation',
  'Lionsgate Entertainment Corp.',
  'NBCUniversal Media, LLC',
  'Netflix, Inc.',
  'Paramount Global',
  'Sony Pictures Entertainment',
  'The Walt Disney Company',
  'Warner Bros. Discovery, Inc.',
];

const JOB_TYPES = ['Remote', 'Hybrid', 'On-site'];
const ALLOWED_DOC_TYPES = ['.pdf', '.docx'];
const MAX_SUPPORTING_DOC_SIZE_MB = 10;

export default function App() {
  // Theme Toggle State Engine
  const [theme, setTheme] = useState('dark');

  // Multi-step Router Flags - Defaulting to Login (-2) on initial page load
  const [step, setStep] = useState(-2);
  const [saveStatus, setSaveStatus] = useState('All progress saved securely');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationError, setVerificationError] = useState('');

  // Primary Employer Tracking States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isUnemployed, setIsUnemployed] = useState(false);

  // Exclusion Filtering States
  const [exclusionQuery, setExclusionQuery] = useState('');
  const [isSearchingExclusions, setIsSearchingExclusions] = useState(false);
  const [excludedCompanies, setExcludedCompanies] = useState([]);

  // Target Compensation & Preferred Matrix States
  const [desiredSalaryMin, setDesiredSalaryMin] = useState(120000);
  const [desiredSalaryMax, setDesiredSalaryMax] = useState(200000);

  const [mostDesired, setMostDesired] = useState('');
  const [secondDesired, setSecondDesired] = useState('');
  const [leastDesired, setLeastDesired] = useState('');

  // Geolocation & Workspace Matrix Settings
  const [maxCommuteMiles, setMaxCommuteMiles] = useState(null);
  const [maxHybridDaysIndex, setMaxHybridDaysIndex] = useState(null);

  const hybridDayOptions = [
    '1 day',
    '2 days or less',
    '3 days or less',
    '4 days or less',
  ];

  // Persistent File Memory
  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetterFile, setCoverLetterFile] = useState(null);
  const [supportingDocsFile, setSupportingDocsFile] = useState(null);
  const [supportingDocError, setSupportingDocError] = useState('');

  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    cellPhone: '',
    currentEmployer: '',
    education: "Bachelor's Degree",
  });

  // Track if fields have been interacted with to show errors conditionally
  const [touchedFields, setTouchedFields] = useState({
    cellPhone: false,
    password: false,
  });

  // Structural Reset Engine
  const resetToHome = () => {
    setStep(-2);
    setSearchQuery('');
    setIsSearching(false);
    setIsUnemployed(false);
    setExclusionQuery('');
    setIsSearchingExclusions(false);
    setExcludedCompanies([]);
    setMostDesired('');
    setSecondDesired('');
    setLeastDesired('');
    setMaxCommuteMiles(null);
    setMaxHybridDaysIndex(null);
    setResumeFile(null);
    setCoverLetterFile(null);
    setSupportingDocsFile(null);
    setSupportingDocError('');
    setLinkedinUrl('');
    setPortfolioUrl('');
    setTouchedFields({ cellPhone: false, password: false });
    setFormData({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      cellPhone: '',
      currentEmployer: '',
      education: "Bachelor's Degree",
    });
  };

  useEffect(() => {
    if (step > 0) {
      setSaveStatus('Saving changes...');
      const t = setTimeout(
        () => setSaveStatus('All progress saved securely'),
        1500
      );
      return () => clearTimeout(t);
    }
  }, [
    step,
    formData.currentEmployer,
    desiredSalaryMin,
    desiredSalaryMax,
    mostDesired,
    secondDesired,
    leastDesired,
    maxCommuteMiles,
    maxHybridDaysIndex,
    resumeFile,
    coverLetterFile,
    supportingDocsFile,
    linkedinUrl,
    portfolioUrl,
    formData.education,
  ]);

  useEffect(() => {
    setSecondDesired('');
    setLeastDesired('');
    if (
      mostDesired !== 'On-site' &&
      secondDesired !== 'On-site' &&
      leastDesired !== 'On-site'
    )
      setMaxCommuteMiles(null);
    if (
      mostDesired !== 'Hybrid' &&
      secondDesired !== 'Hybrid' &&
      leastDesired !== 'Hybrid'
    )
      setMaxHybridDaysIndex(null);
  }, [mostDesired]);

  useEffect(() => {
    setLeastDesired('');
    if (
      mostDesired !== 'On-site' &&
      secondDesired !== 'On-site' &&
      leastDesired !== 'On-site'
    )
      setMaxCommuteMiles(null);
    if (
      mostDesired !== 'Hybrid' &&
      secondDesired !== 'Hybrid' &&
      leastDesired !== 'Hybrid'
    )
      setMaxHybridDaysIndex(null);
  }, [secondDesired]);

  useEffect(() => {
    if (
      mostDesired !== 'On-site' &&
      secondDesired !== 'On-site' &&
      leastDesired !== 'On-site'
    )
      setMaxCommuteMiles(null);
    if (
      mostDesired !== 'Hybrid' &&
      secondDesired !== 'Hybrid' &&
      leastDesired !== 'Hybrid'
    )
      setMaxHybridDaysIndex(null);
  }, [leastDesired]);

  const update = (name, val) => setFormData((p) => ({ ...p, [name]: val }));
  const handleBlur = (field) =>
    setTouchedFields((p) => ({ ...p, [field]: true }));
  const next = () => setStep((p) => p + 1);
  const prev = () => setStep((p) => p - 1);

  const isWorkspaceSelected = (mode) =>
    [mostDesired, secondDesired, leastDesired].includes(mode);

  const isValidUrl = (urlString) => {
    if (!urlString || !urlString.trim()) return true;
    try {
      const parsed = new URL(urlString);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch (_) {
      return false;
    }
  };

  const matchingCompanies = VERIFIED_COMPANIES.filter((company) => {
    const query = searchQuery || '';
    return company.toLowerCase().includes(query.toLowerCase());
  });

  const matchingExclusions = VERIFIED_COMPANIES.filter((company) => {
    const query = exclusionQuery || '';
    return (
      company.toLowerCase().includes(query.toLowerCase()) &&
      !excludedCompanies.includes(company)
    );
  });

  // Strict Validation Rules Engine
  const hasCapital = /[A-Z]/.test(formData.password);
  const hasNumber = /\d/.test(formData.password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);
  const hasLength = formData.password.length >= 8;

  const isPhoneValid = formData.cellPhone.length === 10;
  const isPasswordValid = hasCapital && hasNumber && hasSpecial && hasLength;

  const isStep0Disabled =
    !formData.firstName.trim() ||
    !formData.lastName.trim() ||
    !formData.email.trim() ||
    !isPhoneValid ||
    !isPasswordValid;
  const isStep1Disabled =
    !isUnemployed &&
    (!formData.currentEmployer ||
      (formData.currentEmployer === 'Unlisted_Custom' && !searchQuery.trim()));

  const isStep2Disabled =
    !mostDesired ||
    !secondDesired ||
    !leastDesired ||
    (isWorkspaceSelected('On-site') && maxCommuteMiles === null) ||
    (isWorkspaceSelected('Hybrid') && maxHybridDaysIndex === null);

  const isStep3Disabled =
    !resumeFile ||
    !!supportingDocError ||
    !isValidUrl(linkedinUrl) ||
    !isValidUrl(portfolioUrl);

  const firstTierOptions = JOB_TYPES;
  const secondTierOptions = JOB_TYPES.filter((type) => type !== mostDesired);
  const thirdTierOptions = JOB_TYPES.filter(
    (type) => type !== mostDesired && type !== secondDesired
  );

  const handleSupportingDocChange = (e) => {
    const file = e.target.files[0];
    setSupportingDocError('');
    if (!file) {
      setSupportingDocsFile(null);
      return;
    }
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_SUPPORTING_DOC_SIZE_MB) {
      setSupportingDocError(
        `Payload rejected: Core asset exceeds maximum limit of ${MAX_SUPPORTING_DOC_SIZE_MB}MB.`
      );
      setSupportingDocsFile(null);
    } else {
      setSupportingDocsFile(file);
    }
  };

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    if (verificationCode === '123456') setStep(1);
    else setVerificationError('Invalid code. Use 123456 for this demo.');
  };

  const handleUnemployedToggle = (checked) => {
    setIsUnemployed(checked);
    if (checked) {
      update('currentEmployer', 'Unemployed');
      setSearchQuery('');
      setIsSearching(false);
    } else {
      update('currentEmployer', '');
    }
  };

  // High Contrast Styles Matrix with explicit wrapping rules
  const styles = {
    bg:
      theme === 'dark'
        ? 'bg-slate-950 text-slate-100'
        : 'bg-slate-50 text-slate-900',
    header:
      theme === 'dark'
        ? 'border-slate-800 bg-slate-900/50 text-slate-400'
        : 'border-slate-200 bg-white/80 text-slate-800',
    card:
      theme === 'dark'
        ? 'bg-slate-900 border-slate-800 shadow-2xl'
        : 'bg-white border-slate-200 shadow-xl',
    input:
      theme === 'dark'
        ? 'bg-slate-950 border-slate-800 text-white focus:border-emerald-500 placeholder-slate-600'
        : 'bg-white border-slate-400 text-slate-900 focus:border-emerald-600 placeholder-slate-500 font-medium',
    innerCard:
      theme === 'dark'
        ? 'bg-slate-950/40 border-slate-850'
        : 'bg-slate-50 border-slate-300',
    sliderBg:
      theme === 'dark'
        ? 'bg-slate-950/60 border-slate-900'
        : 'bg-slate-100/80 border-slate-300',
    subText: theme === 'dark' ? 'text-slate-400' : 'text-slate-900 font-medium',
    mutedLabel:
      theme === 'dark'
        ? 'text-slate-400 text-xs tracking-wide block mt-1 whitespace-nowrap'
        : 'text-slate-600 font-semibold text-xs block mt-1 tracking-wide whitespace-nowrap',
    hr: theme === 'dark' ? 'border-slate-800' : 'border-slate-300',
    heading: theme === 'dark' ? 'text-white' : 'text-slate-900 font-extrabold',
    pill:
      theme === 'dark'
        ? 'bg-slate-800 border-slate-700 text-slate-200'
        : 'bg-slate-200 border-slate-400 text-slate-900 font-bold',
    label:
      theme === 'dark'
        ? 'text-slate-300 font-semibold text-xs whitespace-normal break-words'
        : 'text-slate-900 font-bold text-xs whitespace-normal break-words',
  };

  const renderOnSiteSlider = () => {
    const isActive = maxCommuteMiles !== null;
    return (
      <div
        className={`mt-3 pt-3 border-t ${styles.hr} space-y-2.5 ${styles.sliderBg} p-3 rounded-lg`}
      >
        <div className="flex justify-between items-center">
          <span
            className={`text-xs font-semibold whitespace-normal break-words ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
            }`}
          >
            Maximum Commuting Range{' '}
            {!isActive && (
              <span
                className={`${
                  theme === 'dark' ? 'text-amber-500/80' : 'text-amber-700'
                } italic text-[10px] pl-1`}
              >
                (Slide to set requirement)
              </span>
            )}
          </span>
          <span
            className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
              isActive
                ? 'text-emerald-400 bg-slate-900 border-slate-800'
                : 'text-slate-500 bg-slate-950 border-slate-900'
            }`}
          >
            {!isActive
              ? '--- miles'
              : maxCommuteMiles === 50
              ? '50+ miles'
              : `${maxCommuteMiles} miles`}
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="50"
          step="1"
          value={maxCommuteMiles ?? 1}
          onChange={(e) => setMaxCommuteMiles(parseInt(e.target.value))}
          className="w-full cursor-pointer h-1 rounded-lg appearance-none bg-slate-300 dark:bg-slate-800 accent-emerald-500"
        />
      </div>
    );
  };

  const renderHybridSlider = () => {
    const isActive = maxHybridDaysIndex !== null;
    return (
      <div
        className={`mt-3 pt-3 border-t ${styles.hr} space-y-2.5 ${styles.sliderBg} p-3 rounded-lg`}
      >
        <div className="flex justify-between items-center">
          <span
            className={`text-xs font-semibold whitespace-normal break-words ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
            }`}
          >
            In-Office Frequency Preference{' '}
            {!isActive && (
              <span
                className={`${
                  theme === 'dark' ? 'text-amber-500/80' : 'text-amber-700'
                } italic text-[10px] pl-1`}
              >
                (Slide to set requirement)
              </span>
            )}
          </span>
          <span
            className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
              isActive
                ? 'text-emerald-400 bg-slate-900 border-slate-800'
                : 'text-slate-500 bg-slate-950 border-slate-900'
            }`}
          >
            {!isActive ? '--- days' : hybridDayOptions[maxHybridDaysIndex]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="3"
          step="1"
          value={maxHybridDaysIndex ?? 0}
          onChange={(e) => setMaxHybridDaysIndex(parseInt(e.target.value))}
          className="w-full cursor-pointer h-1 rounded-lg appearance-none bg-slate-300 dark:bg-slate-800 accent-emerald-500"
        />
        <div
          className={`flex justify-between text-[9px] px-1 font-bold select-none ${
            theme === 'dark' ? 'text-slate-500' : 'text-slate-800'
          }`}
        >
          <span>1 Day</span>
          <span>2 Days or Less</span>
          <span>3 Days or Less</span>
          <span>4 Days or Less</span>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`min-h-screen ${styles.bg} flex flex-col justify-between font-sans transition-colors duration-150`}
    >
      <header
        className={`border-b ${styles.header} backdrop-blur px-6 py-4 flex justify-between items-center`}
      >
        <span
          onClick={resetToHome}
          className={`font-black tracking-wider uppercase text-sm cursor-pointer select-none transition-colors ${
            theme === 'dark'
              ? 'hover:text-white text-slate-200'
              : 'hover:text-slate-900 text-slate-800'
          }`}
        >
          Job Match
        </span>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span
              className={`text-xs font-bold ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-700'
              }`}
            >
              Mode:
            </span>
            <div className="flex items-center space-x-2 bg-slate-200 dark:bg-slate-800 p-1.5 rounded-full border border-slate-300 dark:border-slate-700 shadow-sm">
              <button
                onClick={() => setTheme('light')}
                className={`p-1 px-3 text-xs font-bold rounded-full transition-all ${
                  theme === 'light'
                    ? 'bg-white text-slate-900 shadow'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                ☀️ Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`p-1 px-3 text-xs font-bold rounded-full transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-950 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🌙 Dark
              </button>
            </div>
          </div>

          {step > 0 && (
            <div
              className={`text-xs px-3 py-1.5 rounded-full border font-mono ${
                theme === 'dark'
                  ? 'bg-slate-800/80 border-slate-700 text-slate-400'
                  : 'bg-slate-100 border-slate-300 text-slate-900 font-bold'
              }`}
            >
              {saveStatus}
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 md:p-6">
        <div
          className={`w-full max-w-xl ${styles.card} rounded-2xl p-6 md:p-8 flex flex-col h-auto transition-colors duration-150`}
        >
          <div className="flex-1 pr-2 space-y-6 py-2 block w-full h-auto">
            {/* LOGIN */}
            {step === -2 && (
              <div className="space-y-6">
                <h1
                  className={`text-2xl font-bold ${styles.heading} text-center whitespace-normal break-words`}
                >
                  Login to your account
                </h1>
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                  />
                  <button
                    onClick={() => setStep(1)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
                  >
                    Sign In
                  </button>
                </div>
                <div className={`border-t ${styles.hr} pt-4 text-center`}>
                  <button
                    onClick={() => setStep(0)}
                    className="text-sm text-emerald-600 dark:text-emerald-500 hover:underline font-bold whitespace-normal break-words"
                  >
                    Create a new account
                  </button>
                </div>
              </div>
            )}

            {/* VERIFICATION */}
            {step === -1 && (
              <form
                onSubmit={handleVerifySubmit}
                className="space-y-6 text-center"
              >
                <h1
                  className={`text-2xl font-bold ${styles.heading} whitespace-normal break-words`}
                >
                  Verify Your Profile
                </h1>
                <p
                  className={`text-xs ${styles.subText} px-8 whitespace-normal break-words`}
                >
                  Enter the 6-digit code sent to your email to verify your
                  identity.
                </p>
                <input
                  type="text"
                  placeholder="000000"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className={`w-full border rounded-lg px-4 py-3 text-center text-xl tracking-[1em] font-mono outline-none ${styles.input}`}
                />
                {verificationError && (
                  <p className="text-xs text-rose-500 font-mono font-bold whitespace-normal break-words">
                    {verificationError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
                >
                  Verify & Continue
                </button>
              </form>
            )}

            {/* CREATE PROFILE */}
            {step === 0 && (
              <div className="space-y-6">
                <h1
                  className={`text-2xl font-bold ${styles.heading} text-center whitespace-normal break-words`}
                >
                  Create Secure Identity Node
                </h1>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) => update('firstName', e.target.value)}
                      className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) => update('lastName', e.target.value)}
                      className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Personal Email"
                    value={formData.email}
                    onChange={(e) => update('email', e.target.value)}
                    className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                  />

                  <div className="bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/40 dark:border-amber-900/50 rounded-lg p-3 text-amber-800 dark:text-amber-500 text-[10px] text-center font-bold italic whitespace-normal break-words">
                    Privacy Enforcement: Never use a current work account.
                  </div>

                  {/* Telephone Input Block with validation prompt */}
                  <div className="space-y-1">
                    <input
                      type="text"
                      placeholder="Cell Phone (10 digits)"
                      value={formData.cellPhone}
                      onBlur={() => handleBlur('cellPhone')}
                      onChange={(e) => {
                        const n = e.target.value.replace(/\D/g, '');
                        if (n.length <= 10) update('cellPhone', n);
                      }}
                      className={`w-full rounded-lg px-4 py-2.5 text-sm font-mono outline-none border ${styles.input}`}
                    />
                    {touchedFields.cellPhone && !isPhoneValid && (
                      <p className="text-[11px] text-rose-500 font-bold pl-1 whitespace-normal break-words">
                        ⚠️ Phone number must contain exactly 10 digits (Numbers
                        only).
                      </p>
                    )}
                  </div>

                  {/* Password field with absolute real-time prompt guidelines */}
                  <div className="space-y-1.5">
                    <input
                      type="password"
                      placeholder="Password"
                      value={formData.password}
                      onBlur={() => handleBlur('password')}
                      onChange={(e) => update('password', e.target.value)}
                      className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                    />
                    <div
                      className={`text-[11px] p-3 rounded-lg border space-y-1 ${
                        theme === 'dark'
                          ? 'bg-slate-950/60 border-slate-800'
                          : 'bg-slate-100 border-slate-300'
                      }`}
                    >
                      <p className="font-bold mb-1 whitespace-normal break-words">
                        Required Criteria Tracker:
                      </p>
                      <div className="grid grid-cols-2 gap-x-2">
                        <p
                          className={
                            hasLength
                              ? 'text-emerald-500 whitespace-normal break-words'
                              : 'text-slate-500 whitespace-normal break-words'
                          }
                        >
                          {hasLength ? '✓' : '•'} At least 8 characters
                        </p>
                        <p
                          className={
                            hasCapital
                              ? 'text-emerald-500 whitespace-normal break-words'
                              : 'text-slate-500 whitespace-normal break-words'
                          }
                        >
                          {hasCapital ? '✓' : '•'} 1 Capital letter
                        </p>
                        <p
                          className={
                            hasNumber
                              ? 'text-emerald-500 whitespace-normal break-words'
                              : 'text-slate-500 whitespace-normal break-words'
                          }
                        >
                          {hasNumber ? '✓' : '•'} 1 Numerical digit
                        </p>
                        <p
                          className={
                            hasSpecial
                              ? 'text-emerald-500 whitespace-normal break-words'
                              : 'text-slate-500 whitespace-normal break-words'
                          }
                        >
                          {hasSpecial ? '✓' : '•'} 1 Special character
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 1: EMPLOYER AND EXCLUSIONS */}
            {step === 1 && (
              <div className="space-y-5 block w-full">
                <div className="text-center space-y-0 flex flex-col items-center justify-center">
                  <h1
                    className={`text-2xl font-extrabold ${styles.heading} tracking-tight whitespace-normal break-words`}
                  >
                    Current Employer
                  </h1>
                  <span className={styles.mutedLabel}>
                    (if currently unemployed mark the checkbox)
                  </span>
                </div>

                <div
                  className={`${styles.innerCard} border rounded-xl p-4 text-xs ${styles.subText} leading-normal text-center shadow-sm whitespace-normal break-words`}
                >
                  By selecting a current employer you are providing privacy over
                  your account. You will not show up in any search from your
                  current employer or any parent or sister companies.
                </div>

                <div className="space-y-3.5 pt-1">
                  <div className="flex justify-between items-end pl-0.5">
                    <label className={styles.label}>Company Search</label>
                  </div>

                  <input
                    type="text"
                    placeholder={
                      isUnemployed
                        ? 'Unemployed state active...'
                        : 'Search company...'
                    }
                    value={searchQuery}
                    disabled={isUnemployed}
                    onFocus={() => setIsSearching(true)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSearchQuery(val);
                      setIsSearching(true);
                      update('currentEmployer', val ? 'Unlisted_Custom' : '');
                    }}
                    className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border disabled:opacity-40 ${styles.input}`}
                  />

                  <div className="flex items-center space-x-2.5 pl-1 pt-0.5">
                    <input
                      type="checkbox"
                      id="unemployedCheckbox"
                      checked={isUnemployed}
                      onChange={(e) => handleUnemployedToggle(e.target.checked)}
                      className="w-4 h-4 rounded accent-emerald-500 border-slate-400 cursor-pointer"
                    />
                    <label
                      htmlFor="unemployedCheckbox"
                      className={`text-xs font-bold cursor-pointer whitespace-normal break-words ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
                      }`}
                    >
                      Check if currently unemployed
                    </label>
                  </div>
                </div>

                {isSearching &&
                  searchQuery.trim().length > 0 &&
                  !isUnemployed && (
                    <div
                      className={`border rounded-lg max-h-32 overflow-y-auto divide-y shadow-xl ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 divide-slate-900'
                          : 'bg-white border-slate-300 divide-slate-200'
                      }`}
                    >
                      {matchingCompanies.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => {
                            update('currentEmployer', c);
                            setSearchQuery(c);
                            setIsSearching(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm font-semibold whitespace-normal break-words ${
                            theme === 'dark'
                              ? 'text-slate-300 hover:bg-slate-900'
                              : 'text-slate-900 hover:bg-slate-100'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                {isUnemployed && (
                  <div className="bg-blue-500/10 dark:bg-blue-950/30 border border-blue-400/40 dark:border-blue-900/40 rounded-xl p-3 text-blue-800 dark:text-blue-400 text-xs text-center font-bold whitespace-normal break-words">
                    ℹ️ Profile set to Unemployed. Your profile will be public to
                    all prospective employers outside of any you exclude in the
                    section below.
                  </div>
                )}

                <hr className={styles.hr} />

                <div className="space-y-3 pt-1 block w-full">
                  <div className="text-center space-y-0 flex flex-col items-center justify-center">
                    <h3
                      className={`text-sm font-bold tracking-wide uppercase whitespace-normal break-words ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
                      }`}
                    >
                      Employer Exclusions
                    </h3>
                    <span className={styles.mutedLabel}>
                      Please select all employers that you either CAN NOT or DO
                      NOT want to work for.
                    </span>
                  </div>

                  <input
                    type="text"
                    placeholder="Search database to exclude companies..."
                    value={exclusionQuery}
                    onFocus={() => setIsSearchingExclusions(true)}
                    onChange={(e) => setExclusionQuery(e.target.value)}
                    className={`w-full rounded-lg px-4 py-2.5 text-sm outline-none border ${styles.input}`}
                  />
                  {isSearchingExclusions &&
                    exclusionQuery.trim().length > 0 && (
                      <div
                        className={`border rounded-lg max-h-32 overflow-y-auto divide-y shadow-2xl ${
                          theme === 'dark'
                            ? 'bg-slate-950 border-slate-800 divide-slate-900'
                            : 'bg-white border-slate-300 divide-slate-200'
                        }`}
                      >
                        {matchingExclusions.map((company) => (
                          <button
                            key={company}
                            type="button"
                            onClick={() => {
                              setExcludedCompanies([
                                ...excludedCompanies,
                                company,
                              ]);
                              setExclusionQuery('');
                              setIsSearchingExclusions(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm font-semibold whitespace-normal break-words ${
                              theme === 'dark'
                                ? 'text-slate-300 hover:bg-slate-900'
                                : 'text-slate-900 hover:bg-slate-100'
                            }`}
                          >
                            + {company}
                          </button>
                        ))}
                      </div>
                    )}
                  {excludedCompanies.length > 0 && (
                    <div
                      className={`flex flex-wrap gap-1.5 p-2 border rounded-xl ${styles.innerCard}`}
                    >
                      {excludedCompanies.map((company) => (
                        <span
                          key={company}
                          className={`inline-flex items-center text-xs pl-2.5 pr-1.5 py-1 rounded-md border whitespace-normal break-words ${styles.pill}`}
                        >
                          {company}
                          <button
                            type="button"
                            onClick={() =>
                              setExcludedCompanies(
                                excludedCompanies.filter((c) => c !== company)
                              )
                            }
                            className="ml-1.5 text-slate-500 hover:text-rose-600 dark:hover:text-white font-extrabold"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 2: COMPENSATION & PREFERENCES */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-1.5 text-center">
                  <h1
                    className={`text-xl font-bold ${styles.heading} tracking-tight whitespace-normal break-words`}
                  >
                    Target Yearly Compensation
                  </h1>
                </div>

                <div
                  className={`space-y-5 border rounded-xl p-4 ${styles.innerCard} shadow-sm`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span
                        className={`text-xs font-bold uppercase whitespace-normal break-words ${
                          theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
                        }`}
                      >
                        Minimum Compensation
                      </span>
                      <span className="text-sm font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                        ${desiredSalaryMin.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="500000"
                      step="5000"
                      value={desiredSalaryMin}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setDesiredSalaryMin(val);
                        if (val > desiredSalaryMax) setDesiredSalaryMax(val);
                      }}
                      className="w-full accent-emerald-500 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span
                        className={`text-xs font-bold uppercase whitespace-normal break-words ${
                          theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
                        }`}
                      >
                        Maximum Compensation
                      </span>
                      <span className="text-sm font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                        ${desiredSalaryMax.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="500000"
                      step="5000"
                      value={desiredSalaryMax}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setDesiredSalaryMax(val);
                        if (val < desiredSalaryMin) setDesiredSalaryMin(val);
                      }}
                      className="w-full accent-emerald-500 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                <hr className={styles.hr} />

                {/* Job Sorting Matrix */}
                <div className="space-y-3">
                  <h1
                    className={`text-xl font-bold ${styles.heading} tracking-tight text-center whitespace-normal break-words`}
                  >
                    Job Type Desired
                  </h1>
                  <div className="grid grid-cols-1 gap-3.5 pt-1">
                    {/* #1 PREFERENCE CARD */}
                    <div
                      className={`border p-3 rounded-xl ${styles.innerCard} shadow-sm`}
                    >
                      <div className="flex items-center justify-between">
                        <label
                          className={`text-base font-bold tracking-wide pl-1 whitespace-normal break-words ${styles.heading}`}
                        >
                          #1 Most Desired
                        </label>
                        <select
                          value={mostDesired}
                          onChange={(e) => setMostDesired(e.target.value)}
                          className={`border rounded-lg px-3 py-1.5 text-xs focus:border-emerald-500 outline-none w-56 font-bold ${styles.input}`}
                        >
                          <option value="" disabled>
                            Select choice...
                          </option>
                          {firstTierOptions.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      {mostDesired === 'On-site' && renderOnSiteSlider()}
                      {mostDesired === 'Hybrid' && renderHybridSlider()}
                    </div>

                    {/* #2 PREFERENCE CARD */}
                    <div
                      className={`border p-3 rounded-xl ${styles.innerCard} shadow-sm`}
                    >
                      <div className="flex items-center justify-between">
                        <label
                          className={`text-base font-bold tracking-wide pl-1 whitespace-normal break-words ${styles.heading}`}
                        >
                          #2 Second Most Desired
                        </label>
                        <select
                          value={secondDesired}
                          disabled={!mostDesired}
                          onChange={(e) => setSecondDesired(e.target.value)}
                          className={`border rounded-lg px-3 py-1.5 text-xs focus:border-emerald-500 outline-none w-56 font-bold ${styles.input}`}
                        >
                          <option value="" disabled>
                            Select choice...
                          </option>
                          {secondTierOptions.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      {secondDesired === 'On-site' && renderOnSiteSlider()}
                      {secondDesired === 'Hybrid' && renderHybridSlider()}
                    </div>

                    {/* #3 PREFERENCE CARD */}
                    <div
                      className={`border p-3 rounded-xl ${styles.innerCard} shadow-sm`}
                    >
                      <div className="flex items-center justify-between">
                        <label
                          className={`text-base font-bold tracking-wide pl-1 whitespace-normal break-words ${styles.heading}`}
                        >
                          #3 Least Desired
                        </label>
                        <select
                          value={leastDesired}
                          disabled={!secondDesired}
                          onChange={(e) => setLeastDesired(e.target.value)}
                          className={`border rounded-lg px-3 py-1.5 text-xs focus:border-emerald-500 outline-none w-56 font-bold ${styles.input}`}
                        >
                          <option value="" disabled>
                            Select choice...
                          </option>
                          {thirdTierOptions.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      {leastDesired === 'On-site' && renderOnSiteSlider()}
                      {leastDesired === 'Hybrid' && renderHybridSlider()}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: ASSET MANAGEMENT & RETENTION */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-1 text-center">
                  <h1
                    className={`text-xl font-bold ${styles.heading} tracking-tight whitespace-normal break-words`}
                  >
                    Highest Level of Education Achieved
                  </h1>
                </div>

                <select
                  value={formData.education}
                  onChange={(e) => update('education', e.target.value)}
                  className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:border-emerald-500 outline-none font-bold ${styles.input}`}
                >
                  {[
                    'High School',
                    "Associate's Degree",
                    "Bachelor's Degree",
                    "Master's Degree",
                    'PhD',
                  ].map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>

                <hr className={styles.hr} />

                {/* Secure Asset Trackers */}
                <div className="space-y-4">
                  <h3
                    className={`text-sm font-bold tracking-wide uppercase whitespace-normal break-words ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-900'
                    }`}
                  >
                    Profile Assets & Verification
                  </h3>

                  {/* Resume Tracker */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className={styles.label}>
                        Upload Resume{' '}
                        <span className="text-rose-500 font-extrabold">*</span>
                      </label>
                      {resumeFile ? (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded whitespace-normal break-words">
                          ✓ Loaded: {resumeFile.name}
                        </span>
                      ) : (
                        <span className="text-[10px] text-rose-600 dark:text-rose-400 font-bold italic whitespace-normal break-words">
                          No File Attached
                        </span>
                      )}
                    </div>
                    <input
                      type="file"
                      accept={ALLOWED_DOC_TYPES.join(',')}
                      onChange={(e) => setResumeFile(e.target.files[0] || null)}
                      className={`w-full rounded-lg px-3 py-2 text-xs file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-bold ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-400 file:bg-slate-800 file:text-slate-200'
                          : 'bg-white border-slate-400 text-slate-900 file:bg-slate-200 file:text-slate-900'
                      } cursor-pointer border`}
                    />
                    <p
                      className={`text-[10px] font-bold whitespace-normal break-words ${
                        theme === 'dark' ? 'text-slate-500' : 'text-slate-800'
                      }`}
                    >
                      Supports .pdf, .docx format structures.
                    </p>
                  </div>

                  {/* Cover Letter Tracker */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className={styles.label}>
                        Upload Cover Letter{' '}
                        <span
                          className={
                            theme === 'dark'
                              ? 'text-slate-500 italic'
                              : 'text-slate-900 font-bold italic'
                          }
                        >
                          (Optional)
                        </span>
                      </label>
                      {coverLetterFile ? (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded whitespace-normal break-words">
                          ✓ Loaded: {coverLetterFile.name}
                        </span>
                      ) : (
                        <span
                          className={`text-[10px] font-bold italic whitespace-normal break-words ${
                            theme === 'dark'
                              ? 'text-slate-600'
                              : 'text-slate-500'
                          }`}
                        >
                          No File Attached
                        </span>
                      )}
                    </div>
                    <input
                      type="file"
                      accept={ALLOWED_DOC_TYPES.join(',')}
                      onChange={(e) =>
                        setCoverLetterFile(e.target.files[0] || null)
                      }
                      className={`w-full rounded-lg px-3 py-2 text-xs file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-bold ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-400 file:bg-slate-800 file:text-slate-200'
                          : 'bg-white border-slate-400 text-slate-900 file:bg-slate-200 file:text-slate-900'
                      } cursor-pointer border`}
                    />
                  </div>

                  {/* Supporting Docs Tracker */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className={styles.label}>
                        Upload Supporting Documents{' '}
                        <span
                          className={
                            theme === 'dark'
                              ? 'text-slate-500 italic'
                              : 'text-slate-900 font-bold italic'
                          }
                        >
                          (Optional)
                        </span>
                      </label>
                      {supportingDocsFile ? (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded whitespace-normal break-words">
                          ✓ Loaded: {supportingDocsFile.name}
                        </span>
                      ) : (
                        <span
                          className={`text-[10px] font-bold italic whitespace-normal break-words ${
                            theme === 'dark'
                              ? 'text-slate-600'
                              : 'text-slate-500'
                          }`}
                        >
                          No File Attached
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-[11px] leading-normal p-2 border rounded-lg italic font-semibold ${styles.innerCard} ${styles.subText} whitespace-normal break-words`}
                    >
                      Please upload all supporting docs with any relevant
                      project work you'd like to pass along to an employer.
                    </p>
                    <input
                      type="file"
                      accept={ALLOWED_DOC_TYPES.join(',')}
                      onChange={handleSupportingDocChange}
                      className={`w-full rounded-lg px-3 py-2 text-xs file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-bold ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-400 file:bg-slate-800 file:text-slate-200'
                          : 'bg-white border-slate-400 text-slate-900 file:bg-slate-200 file:text-slate-900'
                      } cursor-pointer border`}
                    />
                    <div className="flex justify-between text-[10px] pt-0.5 font-bold">
                      <span
                        className={`whitespace-normal break-words ${
                          theme === 'dark' ? 'text-slate-500' : 'text-slate-800'
                        }`}
                      >
                        Supports .pdf, .docx summaries.
                      </span>
                      <span
                        className={`font-mono whitespace-normal break-words ${
                          theme === 'dark' ? 'text-slate-400' : 'text-slate-900'
                        }`}
                      >
                        Max size: 10MB
                      </span>
                    </div>
                    {supportingDocError && (
                      <p className="text-[11px] text-rose-500 font-bold pt-0.5 font-mono whitespace-normal break-words">
                        {supportingDocError}
                      </p>
                    )}
                  </div>

                  {/* Portfolio URL Field */}
                  <div className="space-y-1.5">
                    <label className={styles.label}>
                      Portfolio / Media Work URL{' '}
                      <span
                        className={
                          theme === 'dark'
                            ? 'text-slate-500 italic'
                            : 'text-slate-900 font-bold italic'
                        }
                      >
                        (Example: video/photo media vectors)
                      </span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://vimeo.com/channels/staffpicks"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      className={`w-full border rounded-lg px-4 py-2 text-sm outline-none transition-colors ${
                        !isValidUrl(portfolioUrl)
                          ? 'border-rose-500 focus:border-rose-600'
                          : styles.input
                      }`}
                    />
                    {!isValidUrl(portfolioUrl) && (
                      <p className="text-[10px] text-rose-500 font-mono font-bold whitespace-normal break-words">
                        ⚠️ Invalid web structure syntax. Prefix with http:// or
                        https://
                      </p>
                    )}
                  </div>

                  {/* LinkedIn Field */}
                  <div className="space-y-1.5">
                    <label className={styles.label}>
                      LinkedIn Profile URL{' '}
                      <span
                        className={
                          theme === 'dark'
                            ? 'text-slate-500 italic'
                            : 'text-slate-900 font-bold italic'
                        }
                      >
                        (Optional)
                      </span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/username"
                      value={linkedinUrl}
                      onChange={(e) => setlinkedinUrl(e.target.value)}
                      className={`w-full border rounded-lg px-4 py-2 text-sm outline-none transition-colors ${
                        !isValidUrl(linkedinUrl)
                          ? 'border-rose-500 focus:border-rose-600'
                          : styles.input
                      }`}
                    />
                    {!isValidUrl(linkedinUrl) && (
                      <p className="text-[10px] text-rose-500 font-mono font-bold whitespace-normal break-words">
                        ⚠️ Invalid URL syntax. Must use valid address prefixes.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PERSISTENT FOOTER ACTION BUTTONS */}
          <div
            className={`pt-4 mt-4 border-t ${styles.hr} flex space-x-4 bg-inherit`}
          >
            {step === 0 && (
              <>
                <button
                  onClick={() => setStep(-2)}
                  className={`w-1/3 py-2.5 rounded-lg text-sm font-bold bg-slate-200 dark:bg-slate-800 border dark:border-none ${
                    theme === 'dark'
                      ? 'text-slate-300'
                      : 'text-slate-900 border-slate-300 bg-slate-100'
                  }`}
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(-1)}
                  disabled={isStep0Disabled}
                  className={`w-2/3 font-semibold py-2.5 rounded-lg text-sm border dark:border-none transition-colors ${
                    isStep0Disabled
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 border-slate-300 cursor-not-allowed'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  Initialize Profile
                </button>
              </>
            )}
            {step === 1 && (
              <>
                <button
                  onClick={() => setStep(0)}
                  className={`w-1/3 py-2.5 rounded-lg text-sm font-bold bg-slate-200 dark:bg-slate-800 border dark:border-none ${
                    theme === 'dark'
                      ? 'text-slate-300'
                      : 'text-slate-900 border-slate-300 bg-slate-100'
                  }`}
                >
                  Back
                </button>
                <button
                  onClick={next}
                  disabled={isStep1Disabled}
                  className={`w-2/3 font-semibold py-2.5 rounded-lg text-sm border dark:border-none transition-colors ${
                    isStep1Disabled
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 border-slate-300 cursor-not-allowed'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  Continue
                </button>
              </>
            )}
            {step === 2 && (
              <>
                <button
                  onClick={prev}
                  className={`w-1/3 py-2.5 rounded-lg text-sm font-bold bg-slate-200 dark:bg-slate-800 border dark:border-none ${
                    theme === 'dark'
                      ? 'text-slate-300'
                      : 'text-slate-900 border-slate-300 bg-slate-100'
                  }`}
                >
                  Back
                </button>
                <button
                  onClick={next}
                  disabled={isStep2Disabled}
                  className={`w-2/3 font-semibold py-2.5 rounded-lg text-sm border dark:border-none transition-colors ${
                    isStep2Disabled
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border-slate-300'
                      : 'bg-emerald-600 text-white hover:bg-emerald-500'
                  }`}
                >
                  Next
                </button>
              </>
            )}
            {step === 3 && (
              <>
                <button
                  onClick={prev}
                  className={`w-1/3 py-2.5 rounded-lg text-sm font-bold transition-colors bg-slate-200 dark:bg-slate-800 border dark:border-none ${
                    theme === 'dark'
                      ? 'text-slate-300 hover:bg-slate-750'
                      : 'text-slate-900 border-slate-300 bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  Back
                </button>
                <button
                  onClick={() => alert('Profile Activated!')}
                  disabled={isStep3Disabled}
                  className={`w-2/3 font-semibold py-2.5 rounded-lg text-sm border dark:border-none transition-colors ${
                    isStep3Disabled
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border-slate-300'
                      : 'bg-emerald-600 text-white hover:bg-emerald-500'
                  }`}
                >
                  Publish Profile
                </button>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
