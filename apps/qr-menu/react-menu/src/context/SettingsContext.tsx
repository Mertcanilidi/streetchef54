import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';

export interface Settings {
    siteName?: string;
    phone?: string;
    email?: string;
    address?: string;
    whatsapp?: string;
    workingHours?: string;
}

interface SettingsContextType {
    settings: Settings | null;
    loading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const POLL_INTERVAL = 15000; // 15 seconds

export function SettingsProvider({ children }: { children: ReactNode }) {
    const [settings, setSettings] = useState<Settings | null>(null);
    const [loading, setLoading] = useState(true);
    const settingsRef = useRef<string | null>(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await fetch('/api/settings');
                if (response.ok) {
                    const data = await response.json();
                    const dataString = JSON.stringify(data);

                    if (dataString !== settingsRef.current) {
                        settingsRef.current = dataString;
                        setSettings(data);
                    }
                }
            } catch {
                // Silent fail
            } finally {
                if (loading) {
                    setLoading(false);
                }
            }
        };

        // Initial fetch
        fetchSettings();

        // Start polling
        const intervalId = setInterval(fetchSettings, POLL_INTERVAL);

        return () => {
            clearInterval(intervalId);
        };
    }, [loading]);

    return (
        <SettingsContext.Provider value={{ settings, loading }}>
            {children}
        </SettingsContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}
