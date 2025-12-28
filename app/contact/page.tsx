'use client';

import { useState } from 'react';
import { useContactStore } from '@/stores/contact.store';

export default function ContactPage() {
    const addContact = useContactStore(s => s.addContact);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addContact({ email, message });
        setEmail('');
        setMessage('');
        alert('Submitted!');
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <input
                className="border p-2 w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
            />

            <textarea
                className="border p-2 w-full"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
            />

            <button className="border px-4 py-2">Submit</button>
        </form>
    );
}
