"use strict"
const plusIcon=document.getElementById('plus');
const closeNote=document.getElementById('closeNote');
const deleteNote=document.getElementById('deleteNote');
const layer=document.querySelector('.layer');
const note=document.querySelector('.note');
const searchInput=document.getElementById('searchInput');
const noteTitle=document.getElementById('noteTitle');
const noteContent=document.getElementById('noteContent');
const addNoteBtn=document.getElementById('addNoteBtn');
const updateNoteBtn=document.getElementById('updateNoteBtn');
const rowContainer=document.getElementById('demo');
const lightIcon = document.getElementById('light');
const darkIcon = document.getElementById('dark');
const lightDark=document.querySelectorAll('.light_dark');

// *************light-to-dark*******************
let savedValue=localStorage.getItem('theme')||'light';

function applyTheme(theme) {
    document.body.setAttribute('theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'light') {
        darkIcon.classList.replace('d-none', 'd-block');
        lightIcon.classList.replace('d-block', 'd-none');
        document.querySelector('h2').style.color="black";
        document.querySelector('h3').style.color="black";
        plusIcon.style.backgroundColor="black";
    } else {
        darkIcon.classList.replace('d-block', 'd-none');
        lightIcon.classList.replace('d-none', 'd-block');
        document.querySelector('h2').style.color="cadetblue";
        document.querySelector('h3').style.color="cadetblue";
        plusIcon.style.backgroundColor="cadetblue";
    }
};
applyTheme(savedValue);

lightDark.forEach(btn=>{

    btn.addEventListener('click',function(){

        let currentTheme=document.body.getAttribute('theme');
        let newValue=currentTheme === 'light'?'dark':'light';
        applyTheme(newValue);
        
    })
});

// *********************add notes****************

let allNotes = JSON.parse(localStorage.getItem('notes')) || [];
if (allNotes.length > 0) {
    displayNotes(allNotes);
}

function addNote()
{
    if (!noteTitle.value.trim() || !noteContent.value.trim()) {
        alert("Please fill in both title and content.");
        return;
    }

    const noteData={
        title:noteTitle.value,
        content:noteContent.value,
        date: new Date().toLocaleString(),
        isDone:false
    };

    allNotes.push(noteData);
    localStorage.setItem('notes',JSON.stringify(allNotes));
    displayNotes(allNotes);
    clear();
};

// ******************display notes*****************


function displayNotes(list)
{
    let fragment=document.createDocumentFragment();

    for(let i=0;i<list.length;i++)
    {
        let doneClass=list[i].isDone?'text-decoration-line-through text-body-secondary':' ';
        let checkClass=list[i].isDone?'text-success':' ';

        const container=document.createElement('div');
        container.className="col-sm-6 col-md-4 col-lg-3";

        const colContent=document.createElement('div');
        colContent.className="col-content position-relative bg-white py-3 px-2 rounded-3";

        const innerDiv=document.createElement('div');
        innerDiv.className="col-sm-6 col-md-7 mx-auto mt-5 d-flex justify-content-around align-items-center";

        const cardHead=document.createElement('h4');
        cardHead.className=`text-center py-3 title ${doneClass}`;
        cardHead.textContent=list[i].title;

        const cardContent=document.createElement('p');
        cardContent.className=`${doneClass} note-content`;
        cardContent.textContent=list[i].content;

        const cardDate=document.createElement('p');
        cardDate.textContent=list[i].date;

        const cardBtn=document.createElement('button');
        cardBtn.setAttribute("data-index",`${i}`);
        cardBtn.className="btn btn-warning updateBtn";
        cardBtn.textContent="update";

        const checked=document.createElement('i');
        checked.className=`fa-solid fa-check complete ${checkClass}`;
        checked.setAttribute("data-index",`${i}`);

        const deleteIcon=document.createElement('i');
        deleteIcon.className="fa-solid fa-xmark p-1";
        deleteIcon.id="deleteNote";
        deleteIcon.setAttribute("onclick",`deleteNoteCard(${i})`);

        innerDiv.appendChild(checked);
        innerDiv.appendChild(cardBtn);
        colContent.appendChild(cardHead);
        colContent.appendChild(cardContent);
        colContent.appendChild( cardDate);
        colContent.appendChild( innerDiv);
        colContent.appendChild( deleteIcon);
        container.appendChild(colContent);
        fragment.appendChild(container);
    };
    rowContainer.innerHTML="";
    rowContainer.appendChild(fragment);
};

// ******************delete notes********************
function deleteNoteCard(index)
{
    allNotes.splice(index,1);
    localStorage.setItem('notes',JSON.stringify(allNotes));
    
    let fragment=document.createDocumentFragment();
    rowContainer.innerHTML="";

    if (allNotes.length === 0) {

        const contain=document.createElement('div');
        contain.className="col-sm-12 d-flex align-items-center py-5 mt-5 justify-content-center";

        const colContent=document.createElement('div');
        colContent.className="col-content";

        const h3=document.createElement('h3');
        h3.textContent="No Notes Founded";
        h3.style.color="cadetblue";

        const p=document.createElement('p');
        p.className="cap";
        p.textContent="Create a new note to get started";

        colContent.appendChild(h3);
        colContent.appendChild(p);
        contain.appendChild(colContent);
        fragment.appendChild(contain);
        rowContainer.appendChild(fragment);
    } 
    else {
        displayNotes(allNotes);
    }

};

// ****************search notes*********
function searchNoteCard(term)
{
    const searchedNotes=[];
    for(let i=0;i<allNotes.length;i++)
    {
        if(allNotes[i].title.toLowerCase().includes(term.toLowerCase()))
        {
            searchedNotes.push(allNotes[i]);
        }
    }
    displayNotes(searchedNotes)
};

searchInput.addEventListener('input',()=>{
    searchNoteCard(searchInput.value);
});
// *************clear form*************
function clear()
{
    noteTitle.value=null;
    noteContent.value=null;
};

// ************complete notes**********
rowContainer.addEventListener('click', (e) => {

    if (e.target.classList.contains('complete')) {
        
        let dataIndex=e.target.dataset.index;
        allNotes[dataIndex].isDone=!allNotes[dataIndex].isDone;
        localStorage.setItem('notes', JSON.stringify(allNotes));
        displayNotes(allNotes);
    };
});

// *************update note**********
let updateIndex;
rowContainer.addEventListener('click', (e) => {

    if (e.target.classList.contains('updateBtn')) {
        layer.classList.replace('d-none','d-flex');
        updateIndex=e.target.dataset.index;
        updateForm(updateIndex);
    };
});

function updateForm(updateIndex)
{
    noteTitle.value=allNotes[updateIndex].title;
    noteContent.value=allNotes[updateIndex].content;
    updateNoteBtn.classList.replace('d-none','d-block');
    addNoteBtn.classList.replace('d-block','d-none');

};

function updateNote()
{
    if (!noteTitle.value.trim() || !noteContent.value.trim()) {
        alert("Please fill in both title and content.");
        return;
    };

    allNotes[updateIndex].title=noteTitle.value;
    allNotes[updateIndex].content=noteContent.value;
    allNotes[updateIndex].date = new Date().toLocaleString();

    localStorage.setItem('notes',JSON.stringify(allNotes));
    updateNoteBtn.classList.replace('d-block','d-none');
    addNoteBtn.classList.replace('d-none','d-block');
    displayNotes(allNotes);
};

updateNoteBtn.addEventListener('click',function(){
    updateNote();
    clear();
    layer.classList.replace('d-flex','d-none');
});
// *************events*********





addNoteBtn.addEventListener('click',()=>{
    addNote();
    layer.classList.replace('d-flex','d-none');
});

plusIcon.addEventListener('click',()=>{
    layer.classList.replace('d-none','d-flex');
});

layer.addEventListener('click',()=>{
    layer.classList.replace('d-flex','d-none');
});

closeNote.addEventListener('click',()=>{
    layer.classList.replace('d-flex','d-none');
});

window.addEventListener('keydown',(e)=>{
    if(e.key=='Escape')
    {
        layer.classList.replace('d-flex','d-none');
    }
});

note.addEventListener('click',(e)=>{
    e.stopPropagation();
})