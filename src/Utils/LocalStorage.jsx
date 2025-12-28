// localStorage.clear()

const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 1,
        title: "Submit Report",
        description: "Submit weekly sales report",
        date: "2025-01-10",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        title: "Client Call",
        description: "Call client for requirement discussion",
        date: "2025-01-11",
        category: "Communication",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        title: "Update CRM",
        description: "Update client data in CRM",
        date: "2025-01-12",
        category: "Data",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    firstName: "Amit",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskNumber: 1,
        title: "Design Banner",
        description: "Create banner for marketing campaign",
        date: "2025-01-09",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 1,
        title: "Fix UI Bugs",
        description: "Resolve UI issues on dashboard",
        date: "2025-01-10",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        title: "Team Meeting",
        description: "Attend weekly team meeting",
        date: "2025-01-08",
        category: "Meeting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstName: "Priya",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 1,
        title: "API Testing",
        description: "Test user authentication APIs",
        date: "2025-01-11",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        title: "Bug Fix",
        description: "Fix login issue",
        date: "2025-01-10",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        title: "Documentation",
        description: "Update API documentation",
        date: "2025-01-12",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Neha",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskNumber: 3,
        title: "Database Backup",
        description: "Take daily database backup",
        date: "2025-01-09",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 1,
        title: "Optimize Query",
        description: "Improve slow SQL queries",
        date: "2025-01-11",
        category: "Optimization",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 1,
        title: "Server Check",
        description: "Monitor server health",
        date: "2025-01-12",
        category: "Server",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstName: "Suresh",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 1,
        title: "Content Writing",
        description: "Write blog post for website",
        date: "2025-01-10",
        category: "Content",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskNumber: 3,
        title: "SEO Audit",
        description: "Analyze website SEO",
        date: "2025-01-11",
        category: "SEO",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskNumber: 4,
        title: "Keyword Research",
        description: "Find new keywords",
        date: "2025-01-12",
        category: "SEO",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];



  const admin = [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
] 

export const setLocalStorage =()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage =()=>{
   const employees = JSON.parse(localStorage.getItem('employees'))
   const admin = JSON.parse(localStorage.getItem('admin'))
   
   return {employees , admin}
}