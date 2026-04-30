import { removeBackground } from "https://esm.sh/@imgly/background-removal@1.7.0";

document.addEventListener('DOMContentLoaded', () => {
    const imageInput = document.getElementById('imageInput');
    const dropZone = document.getElementById('dropZone');
    const resultImage = document.getElementById('resultImage');
    const loader = document.getElementById('loader');
    const loadingText = document.getElementById('loadingText');
    const downloadBtn = document.getElementById('downloadBtn');
    const statusText = document.getElementById('statusText');
    
    let processedBlobUrl = null;

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
            imageInput.files = e.dataTransfer.files;
            processImage(e.dataTransfer.files[0]);
        }
    });

    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            processImage(e.target.files[0]);
        }
    });

    async function processImage(file) {
        if (!file || !file.type.startsWith('image/')) {
            alert('Please upload a valid image file (PNG, JPG, WEBP).');
            return;
        }

        statusText.style.display = 'none';
        resultImage.style.display = 'none';
        downloadBtn.style.display = 'none';
        loader.style.display = 'block';
        loadingText.style.display = 'block';

        try {
            const config = {
                publicPath: "https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/"
            };

            const imageBlob = await removeBackground(file, config);

            if (processedBlobUrl) URL.revokeObjectURL(processedBlobUrl);
            processedBlobUrl = URL.createObjectURL(imageBlob);
            
            resultImage.src = processedBlobUrl;
            
            loader.style.display = 'none';
            loadingText.style.display = 'none';
            resultImage.style.display = 'block';
            downloadBtn.style.display = 'block';
            
        } catch (error) {
            console.error("Error processing image:", error);
            alert("An error occurred during the process. Please check the console.");
            
            loader.style.display = 'none';
            loadingText.style.display = 'none';
            statusText.style.display = 'block';
            statusText.textContent = "An error occurred. Please try again.";
        }
    }

    downloadBtn.addEventListener('click', () => {
        if (!processedBlobUrl) return;
        
        const a = document.createElement('a');
        a.href = processedBlobUrl;
        a.download = 'monolith-transparent-image.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
});