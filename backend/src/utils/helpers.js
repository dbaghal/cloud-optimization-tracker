export function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US');
}

export function calculatePercentage(part, total) {
    if (total === 0) return 0;
    return ((part / total) * 100).toFixed(2);
}

export function generateRandomId() {
    return 'id-' + Math.random().toString(36).substr(2, 16);
}