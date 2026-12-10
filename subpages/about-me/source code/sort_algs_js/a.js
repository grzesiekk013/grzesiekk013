var main = document.getElementById("main");
var table = [];
var len = 300;

 
    for (i=0; i<len; i++){
        table[i]=Math.floor(Math.random()*500);
    }

function reset(){
    for (i=0; i<len; i++){
        table[i]=Math.floor(Math.random()*500);
    }
    drawtab(table);
}

function sprawdz(tab){
    var result = tur;
    for(i=0; i<tab.length-1; i++){
        if(tab[i]<=tab[i+1]){
            result=true;
        }
        
        
    }

return result;
}

//draw table
function drawtab(tab){
    for(i=0;i<tab.length;i++){
       document.getElementById("abc"+i).style.height = tab[i]+"px";
       //console.log(i);
    }
}
async function drawtab_a(tab){
    for(i=0;i<tab.length;i++){
       document.getElementById("abc"+i).style.height = tab[i]+"px";
       //console.log(i);
       await new Promise(resolve => setTimeout(resolve, 100));
       
    }
}
function load(){
    drawtab(table);
}
async function gnom(tab){
  
                var index = 0;
                var pomoc = 0;


                while (index < tab.length)
                {
                    drawtab(tab);
                    await new Promise(resolve => setTimeout(resolve, 0.001));
                    if (index == 0)
                    {
                        index++;
                    }
                    if (tab[index] >= tab[index - 1])
                    {
                        index++;
                    }
                    else
                    {
                        pomoc = tab[index];
                        tab[index] = tab[index - 1];
                        tab[index - 1] = pomoc;
                        index--;
                    }
                }return tab;
}
async function bogosort(tab){
    while(true){
        var gotowe=true;
        var pomoc = 0;
        for (i=0;i<tab.length-1;i++){
            if (tab[i] > tab[i + 1])
                        {
                            
                            gotowe = false;
                            break;
                        }
        }
        
        if (gotowe) break;
        console.log("ido");
        for ( i = tab.length - 1; i >= 1; i--)
        {
            var ind = Math.floor(Math.random() * 300);
            
            pomoc = tab[i];;
            tab[i] = tab[ind];
            tab[ind] = pomoc;
            console.log(tab[i]+" "+tab[ind]+ " "+ i+ " "+ ind);
        }
        await new Promise(resolve => setTimeout(resolve, 50));
        drawtab(tab);
    
    }
    return tab;
}

async function zliczanie(arr){

    var helper = []; // This helper will note how many times each number appeared in the arr
    // Since JS arrary is an object and elements are not continuously stored, helper's Space Complexity minor that n
for(var i = 0; i<arr.length; i++){
if(!helper[arr[i]]){
helper[arr[i]] = 1;
}else{
helper[arr[i]] += 1;
}
}

var newArr = []; 
for(i in helper){
while(helper[i]>0){
newArr.push(parseInt(i));
helper[i]--;
drawtab(newArr);
await new Promise(resolve => setTimeout(resolve, 1));
}
}
return newArr; 
    


  
    //metoda przez zliczanie
   
}
async function wybierania(tab)
{
    var pomoc = 0;
    var min, poz;
    for ( n = 0; n < tab.length ; n++)
    {
        drawtab(tab);
            await new Promise(resolve => setTimeout(resolve, 5));
        min = tab[n];
        poz = n;
        for ( i = n + 1; i < tab.length; i++)
        {

            if (tab[i] < min)
            {
                min = tab[i];
                poz = i;
                pomoc = tab[n];
                tab[n] = tab[poz];
                tab[poz] = pomoc;
            }

            

        }
    }
console.log("end");
    return tab;
}
async function bubble(tab){
   console.log(tab.length);
   var pomocnicza = 0;
    for (n = 0; n < tab.length; n++)
    {
        for (i = 0; i < tab.length - 1; i++)
        {
           
            
            if (tab[i] > tab[i + 1])
            {
                
                pomocnicza = tab[i];
                tab[i] = tab[i + 1];
                
                tab[i + 1] = pomocnicza;
                console.log(tab);
                await new Promise(resolve => setTimeout(resolve, 0.01));
                 drawtab_a(tab);
            }
            
            
        }
    }
     return tab;
}
async function quick(arr) {
    const pivot = arr[Math.floor(Math.random() * arr.length)];

    let left = [];
    let right = [];
    let equal = [];
  
    for (let val of arr) {
      if (val < pivot) {
        left.push(val);
      } else if (val > pivot) {
        right.push(val);
      } else {
        equal.push(val);
      }
    }
    return [
      ...quickSort(left),
      ...equal,
      ...quickSort(right)
    ];
  };
function wywolaj_gnom(){
    drawtab(table);
    
    table=gnom(table);
    if(!sprawdz(table)){
        table=gnom(table);
    }
    drawtab(table);
}
function wywolaj_wybieranie(){
    drawtab(table);
    
    table=wybierania(table);
    if(!sprawdz(table)){
        table=wybierania(table);
    }
    drawtab(table);
}

function wywolaj_zliczanie(){
    drawtab(table);
    
    table=zliczanie(table);
    if(!sprawdz(table)){
        table=zliczanie(table);
    }
    drawtab(table);
}
function wywolaj_bogo(){
    drawtab(table);
    
    table=bogosort(table);
    if(!sprawdz(table)){
        table=bogosort(table);
    }
    drawtab(table);
}
function wywolaj_bubble(){
    drawtab(table);
    
    table=bubble(table);
    if(!sprawdz(table)){
        table=bubble(table);
    }
    drawtab(table);
}
function wywolaj_merge(){
    drawtab(table);
    
    table=merge(table);
    if(!sprawdz(table)){
        table=merge(table);
    }
    drawtab(table);
}
function wywolaj_quick(){
    drawtab(table);
    
    table=quick(table);
    if(!sprawdz(table)){
        table=quick(table);
    }
    drawtab(table);
}
