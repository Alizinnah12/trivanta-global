import { useState, useEffect, type FormEvent } from 'react';
import { ArrowRight, Check, Mail, RotateCcw, Copy, ChevronDown, ChevronUp } from 'lucide-react';
import { CONTACT_TOPICS, type ContactTopic } from '../data/portfolio';

interface SavedEnquiry {
  id: string;
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
  createdAt: string;
}

interface ContactSectionProps {
  selectedTopic: ContactTopic;
  onTopicChange: (topic: ContactTopic) => void;
}

const STORAGE_KEY = 'trivanta_global_enquiries_v1';
const CONTACT_EMAIL = 'vantezasupport@gmail.com';

function loadSavedEnquiries(): SavedEnquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection({ selectedTopic, onTopicChange }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<SavedEnquiry | null>(null);
  const [savedEnquiries, setSavedEnquiries] = useState<SavedEnquiry[]>(() => loadSavedEnquiries());
  const [copied, setCopied] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEnquiries));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [savedEnquiries]);

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailValue = email.trim();
    if (!emailValue) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Please share a short message (at least 8 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoUrl = (enquiry: SavedEnquiry) => {
    const subject = encodeURIComponent(`Trivanta Global website enquiry: ${enquiry.topic}`);
    const body = encodeURIComponent(
      `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nTopic: ${enquiry.topic}\n\nMessage:\n${enquiry.message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const buildPlainText = (enquiry: SavedEnquiry) =>
    `To: ${CONTACT_EMAIL}\nSubject: Trivanta Global website enquiry: ${enquiry.topic}\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nTopic: ${enquiry.topic}\n\n${enquiry.message}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const newEnquiry: SavedEnquiry = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic: selectedTopic,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    setSavedEnquiries((prev) => [newEnquiry, ...prev].slice(0, 10));
    setSubmittedEnquiry(newEnquiry);
    setCopied(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const handleCopy = async (enquiry: SavedEnquiry) => {
    try {
      await navigator.clipboard.writeText(buildPlainText(enquiry));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setCopied(false);
  };

  const handleClearHistory = () => {
    setSavedEnquiries([]);
    setHistoryOpen(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact introduction */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#1d63d0] mb-3">Get in touch</p>
            <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-[-0.03em] text-[#0f1f35] text-balance">
              Let’s create new opportunities.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#52647c]">
              Interested in our businesses, a potential partnership or a new opportunity? Send us
              a message and tell us how we can connect.
            </p>

            <div className="mt-8 pt-6 border-t border-[#e2e9f2] space-y-4">
              <div>
                <p className="text-[13px] font-semibold text-[#0f1f35]">Direct email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 inline-block text-[15px] font-medium text-[#1d63d0] hover:underline focus-visible:outline-2 focus-visible:outline-[#1d63d0] rounded"
                >
                  {CONTACT_EMAIL}
                </a>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#52647c]">
                  Use the form to prepare your message and open it directly in your email app
                  addressed to Trivanta Global.
                </p>
              </div>
              <div className="text-[13px] text-[#52647c]">
                <span>E-commerce</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Technology</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Partnerships</span>
              </div>
            </div>

            {/* Optional locally saved drafts toggle (only visible once user saves an enquiry) */}
            {savedEnquiries.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#e2e9f2]">
                <button
                  type="button"
                  onClick={() => setHistoryOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0f1f35] hover:text-[#1d63d0] transition-colors duration-150 cursor-pointer"
                  aria-expanded={historyOpen}
                >
                  <span>Saved messages ({savedEnquiries.length})</span>
                  {historyOpen ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                {historyOpen && (
                  <div className="mt-4 divide-y divide-[#e2e9f2] border-t border-[#e2e9f2]">
                    {savedEnquiries.map((item) => (
                      <div key={item.id} className="py-3.5 text-[13px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#0f1f35] truncate">{item.topic}</span>
                          <span className="text-[#52647c] tabular-nums shrink-0">
                            {item.createdAt}
                          </span>
                        </div>
                        <p className="mt-1 text-[#52647c] line-clamp-2">{item.message}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <a
                            href={buildMailtoUrl(item)}
                            className="text-[#1d63d0] hover:underline font-medium"
                          >
                            Open in email
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(item)}
                            className="text-[#52647c] hover:text-[#0f1f35] font-medium cursor-pointer"
                          >
                            Copy text
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={handleClearHistory}
                        className="text-[12px] font-medium text-[#52647c] hover:text-[#0f1f35] cursor-pointer"
                      >
                        Clear saved messages
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Interactive form or confirmation state */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#f4f7fb] border border-[#e2e9f2] p-6 sm:p-9">
              {submittedEnquiry ? (
                <div aria-live="polite">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#e3f2eb] text-[#146c4a]">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-[24px] tracking-[-0.02em] text-[#0f1f35]">
                    Your message is prepared.
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#52647c]">
                    We saved a local copy in this browser. Open your email app to send it directly
                    to{' '}
                    <span className="font-medium text-[#0f1f35]">{CONTACT_EMAIL}</span>, or copy
                    the formatted message below.
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#dce4ee] space-y-2 text-[14px]">
                    <p>
                      <span className="font-semibold text-[#0f1f35]">To:</span>{' '}
                      <span className="text-[#52647c]">{CONTACT_EMAIL}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-[#0f1f35]">From:</span>{' '}
                      <span className="text-[#52647c]">
                        {submittedEnquiry.name} ({submittedEnquiry.email})
                      </span>
                    </p>
                    <p>
                      <span className="font-semibold text-[#0f1f35]">Topic:</span>{' '}
                      <span className="text-[#52647c]">{submittedEnquiry.topic}</span>
                    </p>
                    <p className="pt-2 text-[#0f1f35] whitespace-pre-line">
                      {submittedEnquiry.message}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoUrl(submittedEnquiry)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in email app</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(submittedEnquiry)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#cdd8e6] bg-white hover:border-[#1d63d0] text-[#0f1f35] text-[14px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copied ? 'Copied' : 'Copy message'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-[#52647c] hover:text-[#0f1f35] text-[14px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Write another</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-semibold text-[#1e314a] mb-2"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Enter your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-md border px-3.5 py-2.5 text-[14px] text-[#0f1f35] bg-white placeholder:text-[#7a8ba0] focus:outline-none focus:ring-2 focus:ring-[#1d63d0]/20 focus:border-[#1d63d0] transition-colors duration-150 ${
                          errors.name ? 'border-[#b42318]' : 'border-[#d3dce8]'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-[12px] text-[#b42318]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-semibold text-[#1e314a] mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-md border px-3.5 py-2.5 text-[14px] text-[#0f1f35] bg-white placeholder:text-[#7a8ba0] focus:outline-none focus:ring-2 focus:ring-[#1d63d0]/20 focus:border-[#1d63d0] transition-colors duration-150 ${
                          errors.email ? 'border-[#b42318]' : 'border-[#d3dce8]'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-[12px] text-[#b42318]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13px] font-semibold text-[#1e314a] mb-2"
                    >
                      What would you like to discuss?
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={selectedTopic}
                      onChange={(e) => onTopicChange(e.target.value as ContactTopic)}
                      className="w-full rounded-md border border-[#d3dce8] px-3.5 py-2.5 text-[14px] text-[#0f1f35] bg-white focus:outline-none focus:ring-2 focus:ring-[#1d63d0]/20 focus:border-[#1d63d0] transition-colors duration-150"
                    >
                      {CONTACT_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-semibold text-[#1e314a] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Write your message..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full rounded-md border px-3.5 py-2.5 text-[14px] text-[#0f1f35] bg-white placeholder:text-[#7a8ba0] focus:outline-none focus:ring-2 focus:ring-[#1d63d0]/20 focus:border-[#1d63d0] transition-colors duration-150 resize-y min-h-[128px] ${
                        errors.message ? 'border-[#b42318]' : 'border-[#d3dce8]'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-[12px] text-[#b42318]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#1d63d0] hover:bg-[#1651b0] text-white text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1d63d0] cursor-pointer"
                    >
                      <span>Prepare Message</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="text-[12px] text-[#52647c]">
                      Sends to {CONTACT_EMAIL}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
