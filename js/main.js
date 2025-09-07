let myHttp = new XMLHttpRequest;
let recipes = [];
let searchMeal = document.getElementById('searchMeal');
//
getData('pasta')
//functionForAPI
function getData(meal) {
    myHttp.open('get',`https://forkify-api.herokuapp.com/api/search?q=${meal}`);
    myHttp.send();
    myHttp.responseType = 'json';
    myHttp.addEventListener('load',function() {
        recipes = myHttp.response.recipes
        display()
    });
}
//functionForDisplay
function display() {
    let box = '';
    for(var i  = 0 ;i < recipes.length; i++) {
        box += `
            <div class="col">
                <div class="inner shadow-lg rounded-3">
                    <!-- image_url -->
                    <img class="w-100" src="${recipes[i].image_url}" alt="">
                    <!-- title -->
                    <h3 class="p-3">${recipes[i].title.split(' ',2).join(' ')}</h3>
                </div>
            </div>
        `
    }
    document.getElementById('cardItem').innerHTML = box;
}
//functionForsearchMeal
searchMeal.addEventListener('input',function() {
    getData(searchMeal.value);
})