'use client';

import { useContactStore } from '@/stores/contact.store';
import { useAuthStore } from '@/stores/auth.store';
import { redirect } from 'next/navigation';

export default function AdminContactsPage() {
    const isAuth = useAuthStore(s => s.isAuth);
    const contacts = useContactStore(s => s.contacts);

    if (!isAuth) redirect('/login');

    return (
        <div className="p-6">
            <h1 className="text-xl mb-4">Contact Responses</h1>

            {contacts.length === 0 && <p>No data</p>}

            <ul className="space-y-3">
                {contacts.map((c) => (
                    <li key={c.id} className="border p-3">
                        <p><b>{c.email}</b></p>
                        <p>{c.message}</p>
                        <small>{c.createdAt}</small>
                    </li>
                ))}
            </ul>
        </div>
    );
}
