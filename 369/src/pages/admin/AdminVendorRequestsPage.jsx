import React, { useState, useEffect } from 'react';
import { Store, CheckCircle, XCircle, Search, Mail, Phone, MapPin, User, Eye, X, FileText, ExternalLink, Building2, ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";

export function AdminVendorRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState(null);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BACKEND_URL}/admin/vendors`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        // Filter only pending requests
        setRequests(data.vendors.filter(v => v.status === 'pending'));
      }
    } catch (error) {
      toast.error('Failed to load vendor requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BACKEND_URL}/admin/vendors/${id}/status`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        toast.success(`Vendor ${newStatus} successfully!`);
        // Remove from list
        setRequests(prev => prev.filter(r => r.id !== id));
      } else {
        const data = await res.json();
        toast.error(data.error || 'Update failed');
      }
    } catch (error) {
      toast.error('Failed to update vendor status');
    }
  };

  const filteredRequests = requests.filter(req => 
    req.store_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendor Requests</h1>
          <p className="text-gray-500 mt-1">Review and approve new seller applications</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search requests by store, name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#fe6603]"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-[#fe6603] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <Store className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No Pending Requests</h3>
          <p className="text-gray-500">There are no new vendor applications to review at this time.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRequests.map(request => (
            <div key={request.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-[#fe6603]">
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{request.store_name}</h3>
                    <p className="text-sm text-gray-500">Applied on {new Date(request.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium capitalize">
                  {request.status}
                </span>
              </div>

              <div className="space-y-3 mb-6 flex-1">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User className="w-4 h-4 text-gray-400" />
                  <span>{request.name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{request.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{request.phone}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-gray-500 font-semibold mb-1">
                    <span className="flex items-center gap-1 text-[#fe6603]"><MapPin className="w-3.5 h-3.5" /> Dispatch Warehouse</span>
                    {request.pickup_pincode ? (
                      <span className="px-2 py-0.5 bg-orange-100 text-[#fe6603] rounded font-bold text-[11px]">{request.pickup_pincode}</span>
                    ) : (
                      <span className="px-1.5 py-0.5 bg-gray-200 text-gray-600 rounded text-[10px]">Unstructured</span>
                    )}
                  </div>
                  {request.pickup_line1 ? (
                    <div className="text-gray-800 leading-relaxed">
                      <p className="font-medium">{request.pickup_line1}{request.pickup_line2 ? `, ${request.pickup_line2}` : ''}</p>
                      <p className="text-gray-600">{request.pickup_city}, {request.pickup_state}</p>
                      <p className="text-gray-500 text-[11px] mt-1 pt-1 border-t border-gray-200/60">
                        Contact: <span className="font-semibold text-gray-700">{request.pickup_contact_name || request.name}</span> &middot; {request.pickup_phone || request.phone}
                      </p>
                    </div>
                  ) : (
                    <p className="text-gray-700">{request.address || 'No address provided'}</p>
                  )}
                  {request.shiprocket_pickup_nickname && (
                    <p className="text-[10px] text-gray-400 font-mono mt-1">
                      SR ID: {request.shiprocket_pickup_nickname}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(request)}
                  className="flex items-center justify-center gap-1.5 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
                >
                  <Eye className="w-4 h-4" /> View Details
                </button>
                <button
                  onClick={() => handleUpdateStatus(request.id, 'rejected')}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-medium"
                >
                  <XCircle className="w-5 h-5" /> Reject
                </button>
                <button
                  onClick={() => handleUpdateStatus(request.id, 'approved')}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                >
                  <CheckCircle className="w-5 h-5" /> Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Vendor KYC & Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setSelectedRequest(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between z-10">
              <div className="flex items-center gap-2.5">
                <Store className="w-5 h-5 text-[#fe6603]" />
                <h2 className="text-lg font-bold text-gray-900">{selectedRequest.store_name} — Application Details</h2>
              </div>
              <button type="button" onClick={() => setSelectedRequest(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-sm">
              {/* Personal & Store */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">Applicant Name</p>
                  <p className="font-semibold text-gray-900">{selectedRequest.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Store / Business Name</p>
                  <p className="font-semibold text-gray-900">{selectedRequest.store_name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-semibold text-gray-900 break-all">{selectedRequest.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-semibold text-gray-900">{selectedRequest.phone}</p>
                </div>
              </div>

              {/* Business Details */}
              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#fe6603]" /> Business Details
                </h3>
                <div>
                  <p className="text-xs text-gray-500">Business Type</p>
                  <p className="font-semibold text-gray-900">{selectedRequest.business_type || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1.5">Business Categories</p>
                  {(() => {
                    let cats = [];
                    try {
                      cats = Array.isArray(selectedRequest.business_categories)
                        ? selectedRequest.business_categories
                        : JSON.parse(selectedRequest.business_categories || '[]');
                    } catch { cats = []; }
                    return cats.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {cats.map((c, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-medium text-gray-800">
                            {c}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500">Not provided</p>
                    );
                  })()}
                  {selectedRequest.other_business_category && (
                    <p className="text-xs text-gray-700 mt-2">
                      <span className="font-semibold">Other specified:</span> {selectedRequest.other_business_category}
                    </p>
                  )}
                </div>
              </div>

              {/* KYC & Documents */}
              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#fe6603]" /> KYC &amp; Identity Documents
                </h3>
                <div>
                  <p className="text-xs text-gray-500">PAN Card Number</p>
                  <p className="font-mono font-bold text-gray-900 tracking-wider">{selectedRequest.pan_number || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Aadhaar Card Document</p>
                  {selectedRequest.aadhaar_doc_url ? (
                    <a
                      href={selectedRequest.aadhaar_doc_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#fe6603] hover:bg-orange-50"
                    >
                      <FileText className="w-4 h-4" /> View Aadhaar Document <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <p className="text-xs text-gray-500">Not uploaded</p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">GST / Business Documents</p>
                  {(() => {
                    let docs = [];
                    try {
                      docs = Array.isArray(selectedRequest.business_doc_urls)
                        ? selectedRequest.business_doc_urls
                        : JSON.parse(selectedRequest.business_doc_urls || '[]');
                    } catch { docs = []; }
                    return docs.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {docs.map((url, idx) => (
                          <a
                            key={idx}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-800 hover:border-[#fe6603] hover:text-[#fe6603]"
                          >
                            <FileText className="w-4 h-4" /> Document #{idx + 1} <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500">None uploaded (Optional)</p>
                    );
                  })()}
                </div>
              </div>

              {/* Warehouse Address */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-xs font-bold text-[#fe6603] mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Pickup / Warehouse Address
                </p>
                {selectedRequest.pickup_line1 ? (
                  <div className="text-xs text-gray-700 space-y-0.5">
                    <p className="font-medium text-gray-900">{selectedRequest.pickup_line1}</p>
                    {selectedRequest.pickup_line2 && <p>{selectedRequest.pickup_line2}</p>}
                    <p>{selectedRequest.pickup_city}, {selectedRequest.pickup_state} — {selectedRequest.pickup_pincode}</p>
                    <p className="text-gray-500 pt-1">Contact: {selectedRequest.pickup_contact_name || selectedRequest.name} &middot; {selectedRequest.pickup_phone || selectedRequest.phone}</p>
                  </div>
                ) : (
                  <p className="text-xs text-gray-700">{selectedRequest.address || 'No address provided'}</p>
                )}
              </div>
            </div>

            <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => { const id = selectedRequest.id; setSelectedRequest(null); handleUpdateStatus(id, 'rejected'); }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-semibold"
              >
                <XCircle className="w-5 h-5" /> Reject
              </button>
              <button
                onClick={() => { const id = selectedRequest.id; setSelectedRequest(null); handleUpdateStatus(id, 'approved'); }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-500 text-white rounded-xl hover:bg-green-600 font-semibold"
              >
                <CheckCircle className="w-5 h-5" /> Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
