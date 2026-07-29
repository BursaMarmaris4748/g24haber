export function timeSince(dateStr: string) {
    const now = new Date();
    const d = new Date(dateStr);
    const diff = Math.floor((now.getTime() - d.getTime()) / 60000); // in minutes

    if (isNaN(diff) || diff < 0) return 'Az önce';

    if (diff < 60) {
        return diff === 0 ? 'Az önce' : `${diff} dk önce`;
    }
    if (diff < 1440) {
        const hours = Math.floor(diff / 60);
        return `${hours} saat önce`;
    }
    if (diff < 2880) {
        const hours = d.getHours().toString().padStart(2, '0');
        const minutes = d.getMinutes().toString().padStart(2, '0');
        return `Dün ${hours}:${minutes}`;
    }

    // Older than yesterday, show full date
    return formatDate(dateStr);
}

export function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;

    return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}
