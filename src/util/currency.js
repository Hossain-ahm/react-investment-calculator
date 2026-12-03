const CURRENCY_OPTIONS = { 'USD': '$', 'EUR': '€', 'GBP': '£', 'JPY': '¥', 'AUD': 'A$', 'CAD': 'C$', 'CHF': 'CHF', 'CNY': '¥', 'SEK': 'kr', 'NZD': 'NZ$' };

export const formatCurrency = (value, currency, options = {}) => {
    const formatter = new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: currency,
        ...options
    });
    return formatter.format(value);
};

export const compactFormatCurrency = (value, currency) => {
    const formatter = new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: currency,
        notation: 'compact',
        compactDisplay: 'short'
    });
    return formatter.format(value);
}

export default CURRENCY_OPTIONS;