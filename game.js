let isMouseDown=false;

function createGrid(width=16,height=16)
{
let cells=document.getElementById('cells');
let containerWidth=cells.offsetWidth;
let containerHeight=cells.offsetHeight;
for(let i=0;i<width*height;i++)
{
    let cell =document.createElement("div");
    cell.style.width= containerWidth/width+'px';
    cell.style.height= containerHeight/height +'px';
    cell.style.backgroundColor='gray';
    cells.append(cell);


    cell.addEventListener("mousedown",(event)=>{
    event.preventDefault();
    let selectColor=document.getElementById('selectColor');
    cell.style.backgroundColor=selectColor.value;
    isMouseDown=true;
    })
    cell.addEventListener("mouseup",(event)=>{

        isMouseDown=false;
    })
    cell.addEventListener('mouseover',(event)=>{
        if(isMouseDown)
        {   
            cell.style.backgroundColor=selectColor.value;

        }
    })

}
}


function updateGrid()
{
    const newWidth=prompt(`Enter the new Width.!`);
    const newHeight=prompt(`Enter the new Height.! `);
    let cells=document.getElementById('cells');
    cells.innerHTML='';
    createGrid(newWidth,newHeight);
    

   

}



createGrid();