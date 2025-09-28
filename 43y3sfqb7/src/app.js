const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let employees = [];

function showMenu() {
    console.log('\nEmployee Management System');
    console.log('1. Add Employee');
    console.log('2. List Employees');
    console.log('3. Remove Employee');
    console.log('4. Exit');
    rl.question('Enter your choice: ', handleMenu);
}

function handleMenu(choice) {
    if (choice === '1') {
        rl.question('Enter employee name: ', (name) => {
            rl.question('Enter employee ID: ', (id) => {
                employees.push({ name, id });
                console.log(`Employee ${name} (ID: ${id}) added successfully.`);
                showMenu();
            });
        });
    } else if (choice === '2') {
        console.log('\nEmployee List:');
        employees.forEach((emp, idx) => {
            console.log(`${idx + 1}. Name: ${emp.name}, ID: ${emp.id}`);
        });
        showMenu();
    } else if (choice === '3') {
        rl.question('Enter employee ID to remove: ', (id) => {
            const index = employees.findIndex(emp => emp.id === id);
            if (index !== -1) {
                const removed = employees.splice(index, 1)[0];
                console.log(`Employee ${removed.name} (ID: ${removed.id}) removed successfully.`);
            } else {
                console.log(`No employee found with ID: ${id}`);
            }
            showMenu();
        });
    } else if (choice === '4') {
        rl.close();
    } else {
        console.log('Invalid choice.');
        showMenu();
    }
}

showMenu();
