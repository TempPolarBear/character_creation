const defaultAvatar =
    "https://placehold.co/200x250/e9ecef/6c757d?text=Choose+Class";

function getSafeAvatar(avatar: unknown): string {
    if (typeof avatar !== "string") {
        return defaultAvatar;
    }

    try {
        const url = new URL(avatar, window.location.origin);

        if (url.protocol === "http:" || url.protocol === "https:") {
            return url.href;
        }
    } catch {
        return defaultAvatar;
    }

    return defaultAvatar;
}

export {
    getSafeAvatar,
};
