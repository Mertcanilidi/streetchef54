import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { t } from '../i18n';
import { useMenuStore } from '../store/useMenuStore';
import { useAuthStore } from '../store/useAuthStore';

interface FormErrors {
    username?: string;
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
}

interface SiteInfoErrors {
    siteName?: string;
    phone?: string;
}

export default function Settings() {
    const navigate = useNavigate();

    // Get settings and actions from store
    const { settings, fetchSettings, updateSettings } = useMenuStore();

    // Get permissions from auth store
    const { canAccessSettings } = useAuthStore();

    // Redirect non-admin users
    useEffect(() => {
        if (!canAccessSettings()) {
            navigate('/dashboard');
        }
    }, [canAccessSettings, navigate]);

    // === HESAP GÜVENLİĞİ FORM ===
    const [formData, setFormData] = useState({
        username: 'admin',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [showSuccess, setShowSuccess] = useState(false);
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // === SİTE BİLGİLERİ FORM ===
    const [siteInfo, setSiteInfo] = useState({
        siteName: '',
        phone: '',
        email: '',
        address: '',
        workingHours: ''
    });

    const [siteInfoErrors, setSiteInfoErrors] = useState<SiteInfoErrors>({});

    // Mock correct password for validation (demo only)
    const MOCK_CURRENT_PASSWORD = 'admin123';

    // Fetch settings on mount
    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    // Populate site info when settings load
    useEffect(() => {
        if (settings) {
            console.log('Settings loaded:', settings);
            setSiteInfo({
                siteName: settings.siteName || '',
                phone: settings.phone || '',
                email: settings.email || '',
                address: settings.address || '',
                workingHours: settings.workingHours || ''
            });
        }
    }, [settings]);

    // === HESAP GÜVENLİĞİ HANDLERS ===
    const validateField = (name: string, value: string): string | undefined => {
        switch (name) {
            case 'username':
                if (!value.trim()) {
                    return 'Lütfen kullanıcı adını girin';
                }
                break;
            case 'currentPassword':
                if (!value.trim()) {
                    return 'Lütfen mevcut şifrenizi girin';
                }
                break;
            case 'newPassword':
                if (value && value.length < 6) {
                    return 'Yeni şifre en az 6 karakter olmalıdır';
                }
                break;
            case 'confirmPassword':
                if (formData.newPassword && value !== formData.newPassword) {
                    return 'Şifreler eşleşmiyor';
                }
                break;
        }
        return undefined;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (touched[name]) {
            const error = validateField(name, value);
            setErrors(prev => ({ ...prev, [name]: error }));

            if (name === 'newPassword' && touched.confirmPassword) {
                const confirmError = formData.confirmPassword && value !== formData.confirmPassword
                    ? 'Şifreler eşleşmiyor'
                    : undefined;
                setErrors(prev => ({ ...prev, confirmPassword: confirmError }));
            }
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const newErrors: FormErrors = {};

        if (!formData.username.trim()) {
            newErrors.username = 'Lütfen kullanıcı adını girin';
        }

        if (!formData.currentPassword.trim()) {
            newErrors.currentPassword = 'Lütfen mevcut şifrenizi girin';
        } else if (formData.currentPassword !== MOCK_CURRENT_PASSWORD) {
            newErrors.currentPassword = 'Şifre hatalı';
        }

        if (formData.newPassword && formData.newPassword.length < 6) {
            newErrors.newPassword = 'Yeni şifre en az 6 karakter olmalıdır';
        }

        if (formData.newPassword && formData.confirmPassword !== formData.newPassword) {
            newErrors.confirmPassword = 'Şifreler eşleşmiyor';
        }

        setErrors(newErrors);
        setTouched({ username: true, currentPassword: true, newPassword: true, confirmPassword: true });

        if (Object.keys(newErrors).length === 0) {
            if (settings) {
                await updateSettings(settings);
            }

            setShowSuccess(true);
            setFormData(prev => ({
                ...prev,
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            }));
            setTouched({});

            setTimeout(() => setShowSuccess(false), 3000);
        }
    };

    // === SİTE BİLGİLERİ HANDLERS ===
    const handleSiteInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setSiteInfo(prev => ({ ...prev, [name]: value }));

        // Clear error when field is edited
        if (siteInfoErrors[name as keyof SiteInfoErrors]) {
            setSiteInfoErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSiteInfoSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('handleSiteInfoSubmit called', siteInfo);

        const newErrors: SiteInfoErrors = {};

        if (!siteInfo.siteName.trim()) {
            newErrors.siteName = 'Restoran adı zorunludur';
        }

        if (!siteInfo.phone.trim()) {
            newErrors.phone = 'Telefon numarası zorunludur';
        }

        setSiteInfoErrors(newErrors);
        console.log('Validation errors:', newErrors);

        if (Object.keys(newErrors).length === 0) {
            console.log('Calling updateSettings...');
            // Update settings via store (optimistic update)
            await updateSettings({
                siteName: siteInfo.siteName,
                phone: siteInfo.phone,
                email: siteInfo.email,
                description: settings?.description || '',
                logoUrl: settings?.logoUrl || '',
                defaultLanguage: settings?.defaultLanguage || 'tr',
                address: siteInfo.address,
                workingHours: siteInfo.workingHours
            });
            console.log('updateSettings completed');
        }
    };

    return (
        <div className="dashboard-container">
            {/* Success Toast */}
            {showSuccess && (
                <div className="success-toast">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Güvenlik ayarları başarıyla güncellendi
                </div>
            )}

            <header className="page-header">
                <h1>{t('pages.settings.title')}</h1>
            </header>
            {/* Settings Grid - 2 columns on desktop */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '2rem',
                alignItems: 'start'
            }}>
                {/* Site Bilgileri Section - LEFT */}
                <div className="settings-card">
                    <div className="settings-card-header">
                        <h2>{t('settings.siteInfo')}</h2>
                    </div>

                    <form onSubmit={handleSiteInfoSubmit} className="settings-form" autoComplete="off">
                        {/* Restoran Adı */}
                        <div className="form-group">
                            <label>
                                {t('settings.restaurantName')} <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                name="siteName"
                                value={siteInfo.siteName}
                                onChange={handleSiteInfoChange}
                                placeholder="Restoran adını girin"
                                className={siteInfoErrors.siteName ? 'input-error' : ''}
                            />
                            {siteInfoErrors.siteName && (
                                <span className="error-message">{siteInfoErrors.siteName}</span>
                            )}
                        </div>

                        {/* Telefon */}
                        <div className="form-group">
                            <label>
                                {t('settings.phone')} <span className="required">*</span>
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={siteInfo.phone}
                                onChange={handleSiteInfoChange}
                                placeholder="0555 123 45 67"
                                className={siteInfoErrors.phone ? 'input-error' : ''}
                            />
                            {siteInfoErrors.phone && (
                                <span className="error-message">{siteInfoErrors.phone}</span>
                            )}
                        </div>

                        {/* E-posta */}
                        <div className="form-group">
                            <label>{t('settings.email')}</label>
                            <input
                                type="email"
                                name="email"
                                value={siteInfo.email}
                                onChange={handleSiteInfoChange}
                                placeholder="info@restoran.com"
                            />
                        </div>

                        {/* Adres */}
                        <div className="form-group">
                            <label>{t('settings.address')}</label>
                            <input
                                type="text"
                                name="address"
                                value={siteInfo.address}
                                onChange={handleSiteInfoChange}
                                placeholder="Restoran adresi"
                            />
                        </div>



                        {/* Çalışma Saatleri */}
                        <div className="form-group">
                            <label>{t('settings.workingHours')}</label>
                            <input
                                type="text"
                                name="workingHours"
                                value={siteInfo.workingHours}
                                onChange={handleSiteInfoChange}
                                placeholder="09:00 - 22:00"
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="primary save-btn">
                                {t('products.form.save')}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Hesap Güvenliği Section - RIGHT */}
                <div className="settings-card">
                    <div className="settings-card-header">
                        <h2>{t('pages.settings.accountSecurity')}</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="settings-form" autoComplete="off">
                        {/* Username - Editable */}
                        <div className="form-group">
                            <label>{t('pages.settings.username')}</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Kullanıcı adınızı girin"
                                autoComplete="off"
                                className={errors.username ? 'input-error' : ''}
                            />
                            {errors.username && (
                                <span className="error-message">{errors.username}</span>
                            )}
                        </div>

                        {/* Current Password - ALWAYS EMPTY on page load */}
                        <div className="form-group">
                            <label>
                                {t('pages.settings.currentPassword')} <span className="required">*</span>
                            </label>
                            <input
                                type="password"
                                name="currentPassword"
                                value={formData.currentPassword}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Mevcut şifrenizi girin"
                                autoComplete="new-password"
                                className={errors.currentPassword ? 'input-error' : ''}
                            />
                            {errors.currentPassword && (
                                <span className="error-message">{errors.currentPassword}</span>
                            )}
                        </div>

                        {/* New Password */}
                        <div className="form-group">
                            <label>{t('pages.settings.newPassword')}</label>
                            <input
                                type="password"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Yeni şifre girin"
                                autoComplete="new-password"
                                className={errors.newPassword ? 'input-error' : ''}
                            />
                            {errors.newPassword && (
                                <span className="error-message">{errors.newPassword}</span>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className="form-group">
                            <label>{t('pages.settings.confirmPassword')}</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Yeni şifreyi tekrar girin"
                                autoComplete="new-password"
                                className={errors.confirmPassword ? 'input-error' : ''}
                            />
                            {errors.confirmPassword && (
                                <span className="error-message">{errors.confirmPassword}</span>
                            )}
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="primary save-btn">
                                {t('pages.settings.saveButton')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
