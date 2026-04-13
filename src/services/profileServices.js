import getDB from '../database/db';

const now = () => new Date().toISOString();
const getRows = (result) => result?.rows?._array ?? [];


export const getProfileLocal = () => {
    try {
        const db = getDB();
        const result = db.execute(`SELECT * FROM profile ORDER BY id DESC LIMIT 1`);
        return getRows(result)[0] ?? null;
    } catch (error) {
        console.error('❌ getProfileLocal failed:', error);
        return null;
    }
};


export const saveProfileLocal = (profile) => {
    try {
        const db = getDB();

        const serverId = String(profile._id ?? profile.id ?? '');
        const name = profile.name ?? profile.fullName ?? '';
        const email = profile.email ?? '';
        const phone = profile.phone ?? profile.phoneNumber ?? '';
        const avatarUrl = profile.avatar ?? profile.avatarUrl ??
            profile.profileImage ?? profile.image ?? '';

        const existing = getRows(
            db.execute(`SELECT id FROM profile LIMIT 1`),
        );

        if (existing.length > 0) {
            // UPDATE the existing row
            db.execute(
                `UPDATE profile SET
           server_id  = ?,
           name       = ?,
           email      = ?,
           phone      = ?,
           avatar_url = ?,
           cached_at  = ?
         WHERE id = ?`,
                [serverId, name, email, phone, avatarUrl, now(), existing[0].id],
            );
            console.log('✅ Profile updated in local DB');
        } else {
            db.execute(
                `INSERT INTO profile (server_id, name, email, phone, avatar_url, cached_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
                [serverId, name, email, phone, avatarUrl, now()],
            );
            console.log('✅ Profile saved to local DB');
        }
    } catch (error) {
        console.error('❌ saveProfileLocal failed:', error);
    }
};

export const clearProfileLocal = () => {
    try {
        const db = getDB();
        db.execute(`DELETE FROM profile`);
        console.log('✅ Profile cleared from local DB');
    } catch (error) {
        console.error('❌ clearProfileLocal failed:', error);
    }
};