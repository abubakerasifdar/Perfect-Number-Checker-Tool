// 30 line of code 10 logical line of code and 20 line of code
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let count = '';
    for (let i = 1; i < input; i++) {
        if(input%i==0){
            count += i + ",";
        }
        console.log(i, "main i hon");
        console.log(count,"main count hoe");
    }
    arraycount = count.split(",")
    len = arraycount.length;
    var Sum = 0;
    var Series = "";
    for (let j = 0; j < len - 1; j++) {
        Series += arraycount[j] + "<br>"
        Sum += Number(arraycount[j])
        console.log(Sum, "Sum is Started");
    }
  
    result = `Your Entered: ${input} & <br>  it's divisible are Following:<br> ${Series} and ${(input==Sum)? (`As Sum of Divisible " ${Sum} " & Your Entered the Digit ${input} Both are equal so this is the Prime Number.`): `As Sum of Divisible " ${Sum} " & Your Entered the Digit ${input}  Both are not equal so this is not the Prime Number.` }`;
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
}