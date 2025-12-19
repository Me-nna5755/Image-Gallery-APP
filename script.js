
// Filter Buttons
const filterBtns = document.querySelectorAll('.filters button');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
        const category = btn.dataset.category;
        galleryItems.forEach(item=>{
            if(category==='all' || item.dataset.category===category){
                item.style.display='block';
            }else{
                item.style.display='none';
            }
        });
    });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close-btn');
const zoomBtns = document.querySelectorAll('.zoom-btn');

zoomBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
        const galleryItem = btn.parentElement;
        const img = galleryItem.querySelector('img');
        lightboxImg.src = img.src;
        lightbox.style.display='flex';
        setTimeout(()=>{ lightbox.classList.add('show'); },10);
    });
});

closeBtn.addEventListener('click', ()=>{
    lightbox.classList.remove('show');
    setTimeout(()=>{ lightbox.style.display='none'; },400);
});

lightbox.addEventListener('click', (e)=>{
    if(e.target===lightbox){
        lightbox.classList.remove('show');
        setTimeout(()=>{ lightbox.style.display='none'; },400);
    }
});
