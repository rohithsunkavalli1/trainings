function main(task){
    console.log(task(10,10,10));
}
main(function(a,b){
    return a+b;
});
main(function(a,b){
    return a-b;
});
main(function(a,b){
    return a*b;
});
main(function(a,b){
    return a/b;
});
main(function(a,b){
    return Math.max(a,b);
});
main(function(a,b){
    return Math.min(a,b);
});
main(function(a,b){
    return a%b;
});
main(function(a,b){
    return a**b;
});
main(function(a,b){
    return a+b+c;
});
main(function(a,b,c){
    return a-b-c;
});