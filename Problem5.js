function removeDuplicate(arr){
    return[...new Set(arr)];

}
const input = [1,2,3,3,4,4];
console.log(removeDuplicate(input))