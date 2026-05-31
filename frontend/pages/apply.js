import React, { useState } from 'react';
import { FaCheckCircle, FaFileAlt, FaUserCheck, FaClipboardList } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { createBooking } from '../utils/api';

export default function Apply() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    employmentType: '',
    monthlyIncome: '',
    propertyType: 'rent',
    budget: '',
    preferredLocation: '',
    bedrooms: '2',
    moveInDate: '',
    message: '',
    agreeTerms: false,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }
    setLoading(true);
    try {
      await createBooking({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        message: `Employment: ${formData.employmentType}, Income: ${formData.monthlyIncome}, Preferred Location: ${formData.preferredLocation}, Move-in: ${formData.moveInDate}, Budget: ₹${formData.budget}, Bedrooms: ${formData.bedrooms}`,
        property: '67a1b2c3d4e5f6a7b8c9d0e1',
      });
      toast.success('Application submitted successfully!');
      setStep(4);
    } catch (error) {
      toast.error('Error submitting application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Apply <span className="text-yellow-400">Now</span>
          </h1>
          <p className="text-primary-200 max-w-2xl mx-auto text-sm sm:text-base">
            Submit your application to rent or buy a property
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-10">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold ${
                  step >= s ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > s ? <FaCheckCircle /> : s}
                </div>
                {s < 3 && <div className={`w-16 sm:w-24 h-1 ${step > s ? 'bg-primary-600' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10">
            {step === 4 ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaCheckCircle className="text-4xl text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Application Submitted!</h2>
                <p className="text-gray-600 mb-6">
                  Thank you for applying! Our team will review your application and get back to you within 24-48 hours.
                </p>
                <button
                  onClick={() => { setStep(1); setFormData({ ...formData, fullName: '', email: '', phone: '', message: '', agreeTerms: false }); }}
                  className="bg-primary-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()}>
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FaUserCheck className="text-primary-600" /> Personal Information
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Address</label>
                        <input type="text" name="address" value={formData.address} onChange={handleChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label>
                        <select name="employmentType" value={formData.employmentType} onChange={handleChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                          <option value="">Select</option>
                          <option value="salaried">Salaried</option>
                          <option value="self-employed">Self-Employed</option>
                          <option value="business">Business Owner</option>
                          <option value="freelancer">Freelancer</option>
                          <option value="retired">Retired</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Income (₹)</label>
                        <input type="number" name="monthlyIncome" value={formData.monthlyIncome} onChange={handleChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="flex justify-end pt-4">
                      <button type="button" onClick={nextStep}
                        className="bg-primary-600 text-white px-8 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition-colors">
                        Next Step
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FaClipboardList className="text-primary-600" /> Property Requirements
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Property Type *</label>
                        <select name="propertyType" value={formData.propertyType} onChange={handleChange} required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                          <option value="rent">Rent</option>
                          <option value="sale">Buy</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Budget (₹) *</label>
                        <input type="number" name="budget" value={formData.budget} onChange={handleChange} required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Location *</label>
                        <input type="text" name="preferredLocation" value={formData.preferredLocation} onChange={handleChange} required
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                        <select name="bedrooms" value={formData.bedrooms} onChange={handleChange}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm">
                          {[1, 2, 3, 4, '5+'].map((n) => (
                            <option key={n} value={n}>{n} BHK</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expected Move-in Date</label>
                      <input type="date" name="moveInDate" value={formData.moveInDate} onChange={handleChange}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm" />
                    </div>
                    <div className="flex justify-between pt-4">
                      <button type="button" onClick={prevStep}
                        className="px-8 py-2.5 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                        Previous
                      </button>
                      <button type="button" onClick={nextStep}
                        className="bg-primary-600 text-white px-8 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition-colors">
                        Next Step
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FaFileAlt className="text-primary-600" /> Additional Information
                    </h2>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm resize-none"
                        placeholder="Any specific requirements or questions..." />
                    </div>
                    <label className="flex items-start gap-3">
                      <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange}
                        className="mt-1" />
                      <span className="text-sm text-gray-600">
                        I confirm that the information provided is accurate and I agree to the{' '}
                        <a href="#" className="text-primary-600 hover:underline">Terms & Conditions</a> and{' '}
                        <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>.
                      </span>
                    </label>
                    <div className="flex justify-between pt-4">
                      <button type="button" onClick={prevStep}
                        className="px-8 py-2.5 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                        Previous
                      </button>
                      <button type="submit" disabled={loading}
                        className="bg-primary-600 text-white px-8 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition-colors disabled:opacity-50">
                        {loading ? 'Submitting...' : 'Submit Application'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
