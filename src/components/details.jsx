import React, { useEffect, useState } from 'react';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import LogoutButton from './logout';

function UserDetails() {
    const [user, setUser] = useState(null);
    const auth = getAuth();

    useEffect(() => {
        // Listen for authentication state changes
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        // Cleanup the listener on unmount
        return () => unsubscribe();
    }, [auth]);

    if (!user) {
        return <p>Please log in to see your profile.</p>;
    }

    return (
        <div className="profile-card">
            <h2>User Profile</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>User ID:</strong> {user.uid}</p>

            <LogoutButton />
        </div>
    );
}

export default UserDetails;