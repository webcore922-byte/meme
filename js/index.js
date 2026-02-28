const input = document.getElementById('userInput');
const displayArea = document.getElementById('displayArea');
async function getMeme() {
    const value = parseInt(input.value);
    displayArea.innerHTML = '';
    if (isNaN(value) || value < 0 || value > 99) {
        displayArea.innerHTML = `<h2 class="text-danger fw-600 mt-2">Please Enter Valid Number</h2>`;
        return;
    }
    try {
        const response = await fetch('https://api.imgflip.com/get_memes');
        const data = await response.json();
        const meme = data.data.memes[value];
        displayArea.innerHTML = `
        <h3 class="text-warning mb-3 fw-bold">${meme.name}</h3>
        <div class="d-flex justify-content-center">
            <img src="${meme.url}" 
                 alt="${meme.name}" 
                 class="img-fluid rounded-3 shadow-lg" 
                 style="max-height: 400px; border: 2px solid #fff;">
        </div>
    `;
    }
    catch (err) {
        displayArea.innerHTML = `<h2 class="text-danger fw-600 mt-2">Error fetching meme: ${err.message}</h2>`;
    }
}








