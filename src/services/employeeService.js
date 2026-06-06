const KEYS = {
    employees: 'employees',
    employeeId: 'employeeId'
}

export const getDepartmentCollection = () => ([
    {id: '1', title: 'Development'},
    {id: '2', title: 'Marketing'},
    {id: '3', title: 'Accounting'},
    {id: '4', title: 'HR'},
])

export function insertEmployee(data) {
    let employees = getAllEmployees() || [];

    data.id = generateEmployeeId();

    employees.push(data);

    localStorage.setItem(KEYS.employees, JSON.stringify(employees));
}

// export function insertEmployee(data) {
    
//     let employees = getAllEmployees() 
//     data['id'] = generateEmployeeId()
//     console.log(data, 'data')
//     employees.push(data)
//     localStorage.setItem(KEYS.employees, JSON.stringify(employees))
// }

// export function generateEmployeeId() {
//     if(localStorage.getItem(KEYS.employeeId)== null)
//         localStorage.setItem(KEYS.employeeId, '0')
//     var id = parseInt(localStorage.getItem(KEYS.employeeId))
//     localStorage.setItem(KEYS.employeeId, (++id).toString())
//     console.log(id, 'id')
//     return id
// }

export function generateEmployeeId() {
    let id = localStorage.getItem(KEYS.employeeId);

    if (id == null) {
        id = 0;
    } else {
        id = parseInt(id);
    }

    id = id + 1;

    localStorage.setItem(KEYS.employeeId, id.toString());

    console.log(id, 'id');

    return id;
}

export function getAllEmployees() {
    if(localStorage.getItem(KEYS.employees) == null) 
        localStorage.setItem(KEYS.employees, JSON.stringify([]))
    let employees = JSON.parse(localStorage.getItem(KEYS.employees))
    // Map the departmentId to department title
    let departments = getDepartmentCollection()
    return employees.map(x => ({
        ...x,
        department: departments[x.departmentId - 1].title
    }))  
}  

// export function getAllEmployees() {
//     let employees = localStorage.getItem(KEYS.employees);

//     if (employees == null) {
//         localStorage.setItem(KEYS.employees, JSON.stringify([]));
//         return [];
//     }

//     return JSON.parse(employees) || [];
// }

export function updateEmployee(data) {
    let employees = getAllEmployees();
    
    let recordIndex = employees.findIndex(x => x.id == data.id);
    employees[recordIndex] = {...data};
    localStorage.setItem(KEYS.employees, JSON.stringify(employees));
}

export function deleteEmployee(id) {
    let employees = getAllEmployees();
    employees = employees.filter(x => x.id !== id);
    localStorage.setItem(KEYS.employees, JSON.stringify(employees));
}

export function getEmployeeById(id) {
    let employees = JSON.parse(localStorage.getItem(KEYS.employees)) 
    employees = employees ? employees : []
    const recordIndex = employees.findIndex(x => x.id === id)
    return recordIndex === -1 ? null : employees[recordIndex]
}