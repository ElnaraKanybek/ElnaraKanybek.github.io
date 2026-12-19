const elnara_assets = [
	{ path: "assets/elnara/photo1.jpg", alt: "Elnara Kanybek - photo 1" },
	{ path: "assets/elnara/photo2.jpg", alt: "Elnara Kanybek - photo 2" },
	{ path: "assets/elnara/photo3.jpg", alt: "Elnara Kanybek - photo 3" },
	{ path: "assets/elnara/photo4.jpg", alt: "Elnara Kanybek - photo 4" },
	{ path: "assets/elnara/photo5.jpg", alt: "Elnara Kanybek - photo 5" },
];

const elnaraContainer = document.getElementById("elnara-container");

// photo1 always shows first; the other photos are shuffled on every page load
const [firstPhoto, ...otherPhotos] = elnara_assets;
otherPhotos.sort(() => Math.random() - 0.5);
elnara_assets.splice(0, elnara_assets.length, firstPhoto, ...otherPhotos);

let imagesHTML = "";
elnara_assets.forEach((asset) => {
	imagesHTML += `<img src="${asset.path}" alt="${asset.alt}"/>`;
});

elnaraContainer.innerHTML = imagesHTML;
