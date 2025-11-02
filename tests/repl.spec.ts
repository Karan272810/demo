function palin(n){
let palindrom = n.toLowerCase()
console.log(palindrom)
for(let i=0;i< palindrom.length/2;i++){
if(palindrom[i] !== palindrom[palindrom.length -1 -i]){
return false
} 
}
return true
}
let x = palin("madaM")
console.log(x)



let sen = "karan kumar A"
let vow = sen.toLowerCase()
let vowels = 'aeiou'
let count = 0;
let space = 0;
let consent = 0;
for(let i = 0;i<vow.length;i++){
    let ch = vow[i]
    if(vowels.includes(ch)){
        count++
    }else if(ch == " "){
        space++
    }else if(ch.match(/[a-zA-z]/)){
        consent++
    }
    // if(vowels.includes(vow[i])){
    //     console.log(vow[i])
    //     count++
    // }

}
console.log(count)
console.log(consent)
console.log(space)

let dup = "automation"
let dupl = dup.split("")
let duplicate = []
for(let i=0;i<=dupl.length;i++){
    for(let j=0;j<=dupl.length;j++){
        if(dupl[i] === dupl[j]){
        console.log(dupl[i])
    }
}
}

let num = 20

for(let i=2; i<=num;i++){
    let isPrime = true
    for(let j=2 ; j<i;j++){
        if(i%j==0){
            isPrime=false
            break
        }
}
if(isPrime)
    console.log(i)

}


function factori(x){
if(x==0){
    console.log("error")
}
let fact = 1
while(x>=1){
    fact *= x
    console.log(fact)
    x--;
}return fact
}
console.log(factori(7))


