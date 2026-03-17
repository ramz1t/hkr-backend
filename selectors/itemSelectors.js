function selectItem(item) {
    return {
        id: item.id,
        listId: item.list_id,
        name: item.name,
        qty: item.qty || '',
        checked: item.checked === 1 || item.checked === true,
        createdAt: item.created_at,
        updatedAt: item.updated_at,
    };
}

function selectItems(items) {
    return items.map(selectItem);
}

module.exports = { selectItem, selectItems };
