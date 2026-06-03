const http = require('http');

const server = new http.createServer((req, res) => {

    let recipe = {
        "id": 1,
        "name": "Classic Margherita Pizza",
        "ingredients": [
        "Pizza dough",
        "Tomato sauce",
        "Fresh mozzarella cheese",
        "Fresh basil leaves",
        "Olive oil",
        "Salt and pepper to taste"
        ]
    }

    let todos = {
        "id": 1,
        "todo": "Do something nice for someone you care about",
        "completed": false,
        "userId": 152
    }

    let users = {

      "id": 1,
      "firstName": "Emily",
      "lastName": "Johnson",
      "maidenName": "Smith",
      "age": 29,
      "gender": "female",
      "email": "emily.johnson@x.dummyjson.com",
      "phone": "+81 965-431-3024",
      "username": "emilys",
      "password": "emilyspass",
      "birthDate": "1996-5-30",
      "image": "https://dummyjson.com/icon/emilys/128",
      "bloodGroup": "O-",
      "height": 193.24,
      "weight": 63.16,
      "eyeColor": "Green",
      "hair": {
        "color": "Brown",
        "type": "Curly"
      }
    }

    let courses = {
        title: "MEARN STACK",
        duration: "six months"
    }

    if(req.url === '/getRecipe'){
        res.end(JSON.stringify(recipe))
    }
    if(req.url === '/getTodos'){
        res.end(JSON.stringify(todos))
    }
    if(req.url === '/getUsers'){
        res.end(JSON.stringify(users))
    }
    if(req.url === '/getCourses'){
        res.end(JSON.stringify(courses))
    }

})

const port = 3000;

server.listen(port, () => {
    console.log("Server is running on port", port);
})