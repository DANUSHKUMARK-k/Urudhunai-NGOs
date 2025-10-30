import React from 'react';

const Dashboard = ({ needs, donors }) => {
  const totalMatches = needs.reduce((sum, need) => sum + need.matches.length, 0);
  const matchedNeeds = needs.filter(need => need.status === 'matched').length;
  const unmatchedNeeds = needs.filter(need => need.status === 'unmatched').length;
  const totalDonors = donors.filter(d => d.type === 'donor').length;
  const totalVolunteers = donors.filter(d => d.type === 'volunteer').length;

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    return status === 'matched' ? 'text-green-600 bg-green-100' : 'text-yellow-600 bg-yellow-100';
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Needs</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{needs.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <span className="text-2xl">📋</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Donors</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{totalDonors}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <span className="text-2xl">🎁</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Volunteers</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{totalVolunteers}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <span className="text-2xl">🤝</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Successful Matches</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{totalMatches}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <span className="text-2xl">✨</span>
            </div>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Need Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Matched</span>
              <span className="font-bold text-green-600">{matchedNeeds}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Unmatched</span>
              <span className="font-bold text-yellow-600">{unmatchedNeeds}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
              <div
                className="bg-green-600 h-2 rounded-full"
                style={{ width: `${needs.length > 0 ? (matchedNeeds / needs.length) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Urgency Breakdown</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">High Priority</span>
              <span className="font-bold text-red-600">
                {needs.filter(n => n.urgency === 'high').length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Medium Priority</span>
              <span className="font-bold text-orange-600">
                {needs.filter(n => n.urgency === 'medium').length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Low Priority</span>
              <span className="font-bold text-green-600">
                {needs.filter(n => n.urgency === 'low').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Needs List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Active Needs</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Organization</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Need Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Urgency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matches</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {needs.map(need => (
                <tr key={need.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{need.orgName}</div>
                    <div className="text-sm text-gray-500">{need.contact}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {need.needType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {need.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(need.urgency)}`}>
                      {need.urgency}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(need.status)}`}>
                      {need.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {need.matches.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Available Donors/Volunteers Directory */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Available Donors & Volunteers</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resources/Skills</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {donors.map(donor => (
                <tr key={donor.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {donor.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      donor.type === 'donor' ? 'text-green-600 bg-green-100' : 'text-blue-600 bg-blue-100'
                    }`}>
                      {donor.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {donor.type === 'donor' 
                      ? donor.resources.map(r => `${r.type} (${r.quantity})`).join(', ')
                      : donor.skills.join(', ') || 'N/A'
                    }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {donor.contact}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      donor.available ? 'text-green-600 bg-green-100' : 'text-gray-600 bg-gray-100'
                    }`}>
                      {donor.available ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Matches */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-gray-800">Recent Matches</h3>
        </div>
        <div className="p-6">
          {needs.filter(need => need.matches.length > 0).length === 0 ? (
            <p className="text-gray-500 text-center py-8">No matches yet</p>
          ) : (
            <div className="space-y-4">
              {needs
                .filter(need => need.matches.length > 0)
                .slice(0, 5)
                .map(need => (
                  <div key={need.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-gray-800">{need.orgName}</h4>
                        <p className="text-sm text-gray-600">
                          Needs: {need.needType} ({need.quantity})
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(need.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <p className="text-sm font-medium text-gray-700">
                        Matched with {need.matches.length} donor(s):
                      </p>
                      {need.matches.slice(0, 3).map((match, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                          <span className="text-sm text-gray-800">{match.donor.name}</span>
                          <span className="text-xs text-gray-600">{match.distance} km away</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
