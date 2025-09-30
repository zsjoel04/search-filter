// const searchInput = document.getElementById("search-input");
// searchInput.addEventListener("keyup", searchFunction);


// const itemList = Array.from(document.querySelectorAll(".product"))
// let saved;


// function searchFunction(myElement){
//     let input = myElement.value.toLowerCase();
//     input = input.replace(/\s+/g, "")
//     itemList.forEach((item) => {
//         let text = item.innerText.trim().toLowerCase().replace(/\s+/g, "");
//         if(text.includes(input)){
//             item.style.display = "block";
//             saved = input
//         }else if(text.includes(saved)){
//             item.style.display = "block";
//         }
//         else{
//             item.style.display = "none";
//         }    
//     })
// } 


//my 2nd solution (I haven't yet figured out how to sort the displayd Items in the correct order, so this solution is incomplete)
const itemList = Array.from(document.querySelectorAll(".product"));

function searchFunction(myElement){
    let input = myElement.value.toLowerCase();  
    input = getArrayFromInput(input);
    itemList.forEach(item => {
        let properies = getArrayFromChildren(item);
        hideNoMatch(input, properies, item);
    });
}

function getArrayFromInput(input){
    return input.trim().split(/\s+/);
}
function getArrayFromChildren(oneItem){
    const listOfChildren = Array.from(oneItem.querySelectorAll("p, span"));
    result = listOfChildren.map(child => child.innerText.toLowerCase())
    return result;
} 

function hasMatch(inputs, properties) {
  return inputs.some(input =>
    properties.some(property => property.includes(input))
  );
}

function hideNoMatch(arrayOfInputs, arrayOfProperties, item){
    if(hasMatch(arrayOfInputs, arrayOfProperties)){
        item.style.display = "block";
    }else{
        item.style.display = "none";
    }
}

// function sortItems()
