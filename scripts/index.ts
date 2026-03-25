async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users'); // запрос для получения данных
        const users = await response.json();
        console.log(users);
        fillTable(users);
    } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
    }
}

// функция заполнения и отображения данных в таблице
function fillTable(users: any[]) {
    const table = document.createElement('table');   // создание элемента таблица
    table.border = '1px';
    const headerRow = document.createElement('tr');  
    const headers = ['ID', 'Name', 'Username', 'Email', 'Phone', 'Website']; // элементы шапки таблицы

    headers.forEach((header) => {
        const th = document.createElement('th');
        th.textContent = header;
        headerRow.appendChild(th);
    });

    table.appendChild(headerRow);

    users.forEach((user) => {
        const row = document.createElement('tr'); // строка для каждого user 
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.website}</td>
        `;
        table.appendChild(row);
    });

    document.body.appendChild(table);
}

fetchUsers();