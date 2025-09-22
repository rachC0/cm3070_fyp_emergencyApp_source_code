const rewardCodes = [
  { id: 1, code: 'CPR-STAR-100', name: 'CPR Training Discount', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] },
  { id: 2, code: 'FIRSTAID-MASTER', name: 'First Aid Kit Voucher', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]  },
  { id: 3, code: 'SAFETY-GURU', name: 'Safety Course Pass', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]  },

  // Supermarket vouchers
  { id: 4, code: 'NTUC-FOOD-50', name: 'Supermarket Voucher $50', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]  },
  { id: 5, code: 'NTUC-FOOD-20', name: 'Supermarket Voucher $20', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]  },

  // Travel vouchers
  { id: 6, code: 'EZLINK-TRAVEL-10', name: 'Travel Fare Voucher $10', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]  },
  { id: 7, code: 'GRAB-RIDE-15', name: 'Grab Ride Voucher $15', status: 'active', expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]  },
];

export default rewardCodes;