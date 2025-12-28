'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';

export default function LoginPage() {
    const login = useAuthStore(s => s.login);
    const router = useRouter();

    const handleLogin = () => {
        const ok = login('admin', '123456');
        if (ok) router.push('/admin/contacts');
    };

    return (
        <div className="p-6">
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}
