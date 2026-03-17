function selectList(list) {
    return {
        id: list.id,
        name: list.name,
        emoji: list.emoji,
        total: list.total ?? 0,
        done: list.done ?? 0,
        createdAt: list.created_at,
    };
}

function selectLists(lists) {
    return lists.map(selectList);
}

module.exports = { selectList, selectLists };
