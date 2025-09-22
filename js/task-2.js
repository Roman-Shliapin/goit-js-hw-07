const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    alt: "Alpine Spring Meadows",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    alt: "Nature Landscape",
  },
  {
    url: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    alt: "Lighthouse Coast Sea",
  }
];
const list = document.querySelector(".gallery");
const imageStr = images.map(img => {
  return `<li><img src="${img.url}" alt="${img.alt}"></li>`
}).join("");

list.insertAdjacentHTML("afterbegin", imageStr);

list.style.display = "flex";
list.style.flexWrap = "wrap";
list.style.gap = "16px";
list.style.listStyle = "none";
list.style.padding = "0";
list.style.margin = "0";

list.querySelectorAll("li").forEach(li => {
  li.style.width = "100%";
});

list.querySelectorAll("img").forEach(img => {
  img.style.width = "100%";
  img.style.height = "auto";
  img.style.borderRadius = "8px";
  img.style.display = "block";
  img.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
});

