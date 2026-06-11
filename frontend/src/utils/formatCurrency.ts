/**
 * Format number to Indian currency format with lakhs and crores
 * Examples:
 * 1000 -> 1,000
 * 10000 -> 10,000
 * 100000 -> 1,00,000
 * 1000000 -> 10,00,000
 * 10000000 -> 1,00,00,000
 */
export const formatIndianNumber = (num: number): string => {
  if (num === undefined || num === null) return '0';
  
  const numStr = num.toString();
  const [integerPart, decimalPart] = numStr.split('.');
  
  // For numbers less than 1000, no formatting needed
  if (parseInt(integerPart) < 1000) {
    return decimalPart ? `${integerPart}.${decimalPart}` : integerPart;
  }
  
  // Indian numbering system: last 3 digits, then groups of 2
  let lastThree = integerPart.substring(integerPart.length - 3);
  let otherNumbers = integerPart.substring(0, integerPart.length - 3);
  
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  
  // Add commas for every 2 digits from right to left
  let result = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  
  // Add decimal part if exists
  if (decimalPart) {
    result += '.' + decimalPart;
  }
  
  return result;
};

/**
 * Format currency with Indian Rupee symbol and Indian number format
 */
export const formatIndianCurrency = (amount: number, decimals: number = 2): string => {
  if (amount === undefined || amount === null) return '₹0';
  
  const fixedAmount = decimals > 0 ? amount.toFixed(decimals) : Math.round(amount).toString();
  return '₹' + formatIndianNumber(parseFloat(fixedAmount));
};

/**
 * Format large numbers with lakhs and crores notation
 * Examples:
 * 100000 -> 1 Lakh
 * 10000000 -> 1 Crore
 */
export const formatIndianShorthand = (num: number): string => {
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  } else if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} L`;
  } else if (num >= 1000) {
    return `₹${(num / 1000).toFixed(2)} K`;
  }
  return `₹${num.toFixed(2)}`;
};
