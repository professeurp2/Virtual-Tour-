let viewer;
let tourData;

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('data/tour.json');
        tourData = await response.json();
        initializeTour();
        populateUI();
        setupEventListeners();
    } catch (error) {
        console.error("Error loading tour data:", error);
    }
});

function initializeTour() {
    viewer = pannellum.viewer('panorama', {
        ...tourData.default,
        "scenes": tourData.scenes,
        "autoLoad": true,
        "showControls": false,
        "hotspotDebug": false
    });
}

function populateUI() {
    const scenesList = document.getElementById('scenes-list');
    const bottomGallery = document.getElementById('bottom-gallery');
    const modelsList = document.getElementById('models-list');

    // Clear UI
    scenesList.innerHTML = '';
    bottomGallery.innerHTML = '';
    modelsList.innerHTML = '';

    // Scenes
    tourData.ui_data.gallery.forEach(scene => {
        const li = document.createElement('li');
        li.className = 'nav-item';
        li.innerHTML = `<i data-lucide="map-pin" size="18"></i> ${scene.title}`;
        li.onclick = () => loadScene(scene.id);
        scenesList.appendChild(li);

        const card = document.createElement('div');
        card.className = 'thumb-card';
        card.innerHTML = `<img src="${scene.thumb}"><span class="thumb-title">${scene.title}</span>`;
        card.onclick = () => loadScene(scene.id);
        bottomGallery.appendChild(card);
    });

    // 3D Models
    tourData.ui_data.models.forEach(model => {
        const li = document.createElement('li');
        li.className = 'nav-item';
        li.innerHTML = `<i data-lucide="box" size="18"></i> ${model.name}`;
        li.onclick = () => openModelModal(model);
        modelsList.appendChild(li);
    });

    lucide.createIcons();
}

function loadScene(id) {
    viewer.loadScene(id);
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
}

function setupEventListeners() {
    const toggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    toggle.onclick = () => {
        sidebar.classList.toggle('open');
        toggle.innerHTML = sidebar.classList.contains('open') ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
        lucide.createIcons();
    };

    document.getElementById('zoom-in').onclick = () => viewer.setHfov(viewer.getHfov() - 10);
    document.getElementById('zoom-out').onclick = () => viewer.setHfov(viewer.getHfov() + 10);
    document.getElementById('fullscreen').onclick = () => viewer.toggleFullscreen();

    document.getElementById('hide-ui').onclick = () => {
        const state = document.getElementById('app-header').style.visibility === 'hidden';
        ['app-header', 'sidebar', 'sidebar-toggle', 'bottom-gallery', 'controls-bar'].forEach(id => {
            document.getElementById(id).style.opacity = state ? '1' : '0';
            document.getElementById(id).style.visibility = state ? 'visible' : 'hidden';
        });
    };

    document.getElementById('close-modal').onclick = () => {
        document.getElementById('model-modal').classList.remove('open');
    };
}

function openModelModal(model) {
    const modal = document.getElementById('model-modal');
    const viewer3d = document.getElementById('main-model-viewer');
    viewer3d.src = model.src;
    document.getElementById('model-name').innerText = model.name;
    document.getElementById('model-description').innerText = model.description;
    modal.classList.add('open');
}
