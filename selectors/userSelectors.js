function selectPublicUser(user) {
    return {
        id: user.id,
        username: user.username,
        createdAt: user.created_at,
    };
}

module.exports = { selectPublicUser };
