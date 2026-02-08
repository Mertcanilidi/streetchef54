import { useSettings } from '../context/SettingsContext';

function Footer() {
    const currentYear = new Date().getFullYear();
    const { settings } = useSettings();

    const hasContactInfo = settings && (
        settings.phone ||
        settings.whatsapp ||
        settings.email ||
        settings.address ||
        settings.workingHours
    );

    return (
        <footer className="footer-full">
            {hasContactInfo && (
                <div className="footer-contact">
                    {settings.phone && (
                        <a href={`tel:${settings.phone}`} className="footer-link">
                            📞 {settings.phone}
                        </a>
                    )}
                    {settings.whatsapp && (
                        <a
                            href={`https://wa.me/${settings.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                        >
                            💬 WhatsApp
                        </a>
                    )}
                    {settings.email && (
                        <a href={`mailto:${settings.email}`} className="footer-link">
                            ✉️ {settings.email}
                        </a>
                    )}
                    {settings.address && (
                        <span className="footer-text">📍 {settings.address}</span>
                    )}
                    {settings.workingHours && (
                        <span className="footer-text">🕐 {settings.workingHours}</span>
                    )}
                </div>
            )}
            <div className="footer-center">
                &copy; {currentYear} {settings?.siteName || 'Street Chef'}. Tüm hakları saklıdır.
            </div>
        </footer>
    )
}

export default Footer
