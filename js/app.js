console.log("App Started");

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('../service-worker.js');
}