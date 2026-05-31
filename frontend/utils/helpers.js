export const formatPrice = (price) => {
  if (!price) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const getPropertyTypeColor = (type) => {
  return type === 'rent'
    ? 'bg-green-100 text-green-800'
    : 'bg-blue-100 text-blue-800';
};

export const getStatusColor = (status) => {
  const colors = {
    available: 'bg-green-100 text-green-800',
    booked: 'bg-yellow-100 text-yellow-800',
    sold: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};
