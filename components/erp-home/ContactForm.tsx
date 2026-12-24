'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { submitCrmLead, submitWeb3Form } from '@/lib/leads';

export default function ContactForm() {
  const router = useRouter();
  const [formState, setFormState] = useState({ Name: '', Business: '', BusinessType: '', Phone: '', Email: '', City: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [businessSelect, setBusinessSelect] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    const lead = {
      source: 'Demo request (/erp)',
      name: formState.Name,
      email: formState.Email,
      phone: formState.Phone,
      company: formState.Business,
      type: formState.BusinessType,
      city: formState.City,
    };
    void submitCrmLead(lead);
    try {
      await submitWeb3Form(lead);
      router.push('/thank-you');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="relative group">
        <input
          id="erp-Name"
          type="text"
          name="Name"
          required
          value={formState.Name}
          className="w-full bg-transparent border-b border-gray-300 py-3 text-[#1C1813] focus:outline-none focus:border-[#D6B373] transition-colors peer"
          placeholder=" " 
          onChange={handleChange}
        />
        <label htmlFor="erp-Name" className="absolute left-0 top-3 text-[#6E665A] text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#80601F] peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#80601F]">
          Your Name
        </label>
      </div>

      <div className="relative group">
        <input
          id="erp-Business"
          type="text"
          name="Business"
          required
          value={formState.Business}
          className="w-full bg-transparent border-b border-gray-300 py-3 text-[#1C1813] focus:outline-none focus:border-[#D6B373] transition-colors peer"
          placeholder=" "
          onChange={handleChange}
        />
        <label htmlFor="erp-Business" className="absolute left-0 top-3 text-[#6E665A] text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#80601F] peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#80601F]">
          Jewellery Business Name
        </label>
      </div>

      {businessSelect !== 'Other' ? (
        <div className="relative group">
          <select
            id="erp-BusinessType"
            required
            value={businessSelect}
            onChange={(e) => {
              const option = e.target.value;
              setBusinessSelect(option);
              setFormState({ ...formState, BusinessType: option === 'Other' ? '' : option });
            }}
            className={`w-full appearance-none bg-transparent border-b border-gray-300 py-3 pr-8 focus:outline-none focus:border-[#D6B373] transition-colors cursor-pointer ${businessSelect ? 'text-[#1C1813]' : 'text-transparent'}`}
          >
            <option value="" disabled hidden></option>
            <option value="Retailer">Retailer</option>
            <option value="Wholesaler">Wholesaler</option>
            <option value="Other">Other (Type your own)</option>
          </select>
          <label
            htmlFor="erp-BusinessType"
            className={`absolute left-0 transition-all pointer-events-none ${businessSelect ? '-top-4 text-xs text-[#80601F]' : 'top-3 text-sm text-[#6E665A] peer-focus:-top-4'}`}
          >
            Business Type *
          </label>
          <div className="absolute right-0 top-3 pointer-events-none text-[#6E665A]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      ) : (
        <div className="relative flex items-end gap-2">
          <div className="relative flex-1 group">
            <input
              id="erp-BusinessType"
              type="text"
              name="BusinessType" 
              required 
              value={formState.BusinessType} 
              className="w-full bg-transparent border-b border-gray-300 py-3 text-[#1C1813] focus:outline-none focus:border-[#D6B373] transition-colors peer"
              placeholder=" " 
              onChange={handleChange} 
              autoFocus
            />
            <label htmlFor="erp-BusinessType" className="absolute left-0 top-3 text-[#6E665A] text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#80601F] peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#80601F]">
              Specify Business Type *
            </label>
          </div>
          <button 
            type="button"
            onClick={() => {
              setBusinessSelect('');
              setFormState({ ...formState, BusinessType: '' });
            }}
            className="p-2 mb-1 rounded-full text-[#6E665A] hover:text-[#1C1813] hover:bg-gray-100 transition-all"
            title="Back to options"
            aria-label="Back to business type options"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      )}

      <div className="relative group">
        <input
          id="erp-Email"
          type="email"
          name="Email"
          value={formState.Email}
          className="w-full bg-transparent border-b border-gray-300 py-3 text-[#1C1813] focus:outline-none focus:border-[#D6B373] transition-colors peer"
          placeholder=" "
          onChange={handleChange}
        />
        <label htmlFor="erp-Email" className="absolute left-0 top-3 text-[#6E665A] text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#80601F] peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#80601F]">
          Email Address (Optional)
        </label>
      </div>

      <div className="relative group">
        <input
          id="erp-City"
          type="text"
          name="City"
          value={formState.City}
          className="w-full bg-transparent border-b border-gray-300 py-3 text-[#1C1813] focus:outline-none focus:border-[#D6B373] transition-colors peer"
          placeholder=" "
          onChange={handleChange}
        />
        <label htmlFor="erp-City" className="absolute left-0 top-3 text-[#6E665A] text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#80601F] peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#80601F]">
          City (Optional)
        </label>
      </div>

      <div className="relative group">
        <input
          id="erp-Phone"
          type="tel"
          name="Phone"
          required
          value={formState.Phone}
          className="w-full bg-transparent border-b border-gray-300 py-3 text-[#1C1813] focus:outline-none focus:border-[#D6B373] transition-colors peer"
          placeholder=" "
          onChange={handleChange}
        />
        <label htmlFor="erp-Phone" className="absolute left-0 top-3 text-[#6E665A] text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#80601F] peer-not-placeholder-shown:-top-4 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-[#80601F]">
          Phone Number
        </label>
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-[#8A2B1E]">Something went wrong. Please call +91 93711 23699 or email info@metavoq.com.</p>
      )}
      <button 
        disabled={status === 'submitting'}
        className="w-full bg-[#1C1813] text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#D6B373] transition-colors duration-300 mt-6 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? 'Sending...' : 'Schedule My Demo'}
      </button>

    </form>
  );
}
