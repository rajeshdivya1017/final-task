


// selecting function

let input = document.querySelector("input")


// adding value in calc fun

function adding(a){
    input.value += a
}

// clear value function

function clr(){
    input.value = ""
}

// Del value in calc by one by one

function del(){
    input.value = input.value.slice(0,input.value.length-1)

}


// final  report

function final(){
    input.value = eval(input.value)   //eval:whenever we give string into eval
}                                            it change into an number
 