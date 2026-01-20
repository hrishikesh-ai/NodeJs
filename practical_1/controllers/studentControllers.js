import expressAsyncHandler from "express-async-handler";

const getStudentsListController = expressAsyncHandler(async (req, res) => {
    return res.json({
        students: [
            {
                "id": 1,
                "name": "Alice Johnson",
                "age": 20,
                "grade": "A",
                "email": "alice.johnson@student.edu",
                "course": "Computer Science"
            },
            {
                "id": 2,
                "name": "Bob Smith",
                "age": 21,
                "grade": "B",
                "email": "bob.smith@student.edu",
                "course": "Mechanical Engineering"
            },
            {
                "id": 3,
                "name": "Carol Williams",
                "age": 19,
                "grade": "A",
                "email": "carol.williams@student.edu",
                "course": "Mathematics"
            },
            {
                "id": 4,
                "name": "David Brown",
                "age": 22,
                "grade": "C",
                "email": "david.brown@student.edu",
                "course": "Physics"
            },
            {
                "id": 5,
                "name": "Emma Davis",
                "age": 20,
                "grade": "B",
                "email": "emma.davis@student.edu",
                "course": "Chemistry"
            }
        ],
    })
});

const getTeachersListController = expressAsyncHandler(async (req, res) => {
    return res.json({
        teachers: [
            {
                "id": 101,
                "name": "Dr. John Miller",
                "age": 45,
                "email": "john.miller@college.edu",
                "subject": "Computer Science",
                "experienceYears": 15
            },
            {
                "id": 102,
                "name": "Prof. Sarah Wilson",
                "age": 40,
                "email": "sarah.wilson@college.edu",
                "subject": "Mathematics",
                "experienceYears": 12
            },
            {
                "id": 103,
                "name": "Dr. Michael Anderson",
                "age": 50,
                "email": "michael.anderson@college.edu",
                "subject": "Physics",
                "experienceYears": 20
            },
            {
                "id": 104,
                "name": "Prof. Laura Thomas",
                "age": 38,
                "email": "laura.thomas@college.edu",
                "subject": "Chemistry",
                "experienceYears": 10
            },
            {
                "id": 105,
                "name": "Dr. Robert Taylor",
                "age": 48,
                "email": "robert.taylor@college.edu",
                "subject": "Mechanical Engineering",
                "experienceYears": 18
            }
        ]
    })
});

export {
    getStudentsListController,
    getTeachersListController
};