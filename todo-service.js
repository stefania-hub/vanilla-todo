function getAllTodos() {
    const apiUrl= "https://694115c8686bc3ca81658f4b.mockapi.io/api/v1/todos"


    return fetch(apiUrl)
    .then(response => response.json())
    .then(result => result)
    .catch(error => console.error("aiutooo", error));
}


function getTodo(id){
     const apiUrl= "https://694115c8686bc3ca81658f4b.mockapi.io/api/v1/todos/" + id;

     return fetch(apiUrl)
    .then(response => response.json())
    .then(result => result)
    .catch(error => console.error("aiutooo", error));


}