const container = document.querySelector('.container');
const unsplashURL = 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=500&h=500';
const rows = 10;

for (let i = 0; i < rows * 3; i++) {
    const img = document.createElement('img');
    img.src = `${unsplashURL}${getRandomSize()}?sig=${i}`; // add ?sig=i to force different images
    container.appendChild(img);
}

function getRandomSize() {
    return `${getRandomNr()}x${getRandomNr()}`; // no spaces
}

function getRandomNr() {
    return Math.floor(Math.random() * 200) + 300; // sizes between 300-500
}
