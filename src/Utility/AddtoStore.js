const getStoredApp = () => {
    const storedAppStr = localStorage.getItem("installList");
    if (storedAppStr) {
        return JSON.parse(storedAppStr);
    } else {
        return [];
    }
};

const removeId = (id) => {
    localStorage.removeItem(id)
}

const addToStoredDB = (id) => {
    const storedAppData = getStoredApp();

    if (storedAppData.includes(id)) {
        alert("App already installed");
    } else {
        storedAppData.push(id);
        localStorage.setItem("installList", JSON.stringify(storedAppData));
        event.target.textContent = "Installed";
    }
};

export { addToStoredDB, getStoredApp, removeId };


