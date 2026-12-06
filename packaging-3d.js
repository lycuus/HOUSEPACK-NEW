import * as THREE from 'three';
import { BOX_MODELS, createPackagingViewport } from './box-engine.js';

const state = {
    modelId: 'mailer-box',
    dims: { l: 25, w: 20, h: 8 },
    materialKey: 'kraft',
    fold: 0.35,
    autoFold: false,
    autoDirection: 1,
    showCreaseLines: true,
    logoTexture: null
};

const container = document.getElementById('canvas3dContainer');
const loaderOverlay = document.getElementById('loaderOverlay');
const modelGrid = document.getElementById('modelGrid');
const foldSlider = document.getElementById('foldSlider');
const foldPercentBadge = document.getElementById('foldPercentBadge');
const autoFoldBtn = document.getElementById('autoFoldBtn');

const viewport = createPackagingViewport(container);

function rebuildSceneModel() {
    const assembly = viewport.buildBox(state);
    document.getElementById('flatAreaValue').textContent = `${assembly.flatW} × ${assembly.flatH} cm`;
    document.getElementById('activeDimensionsTag').textContent = `${state.dims.l} × ${state.dims.w} × ${state.dims.h} cm`;
    updateWhatsAppLink();
}

function updateWhatsAppLink() {
    const model = BOX_MODELS.find((m) => m.id === state.modelId);
    const msg = `Halo HousePack.Id, saya tertarik memesan box model *${model.name}* ukuran ${state.dims.l} x ${state.dims.w} x ${state.dims.h} cm dengan bahan ${state.materialKey.toUpperCase()}. Bisa minta penawaran harga?`;
    document.getElementById('waConsultBtn').href = `https://wa.me/628131839916?text=${encodeURIComponent(msg)}`;
}

function renderModelCards() {
    modelGrid.innerHTML = '';
    BOX_MODELS.forEach((model) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `model-card ${model.id === state.modelId ? 'active' : ''}`;
        btn.dataset.id = model.id;
        btn.innerHTML = `
            <div class="model-dieline-icon">${model.svg}</div>
            <div>
                <div class="model-card-name">${model.name}</div>
                <div class="model-card-sub">${model.tag}</div>
            </div>
        `;
        btn.addEventListener('click', () => selectModel(model.id));
        modelGrid.appendChild(btn);
    });
}

function selectModel(modelId) {
    const model = BOX_MODELS.find((m) => m.id === modelId);
    if (!model) return;

    state.modelId = modelId;
    state.dims = { ...model.defaultDims };

    document.getElementById('inputLength').value = state.dims.l;
    document.getElementById('inputWidth').value = state.dims.w;
    document.getElementById('inputHeight').value = state.dims.h;
    document.getElementById('activeModelTitle').textContent = model.name;
    document.getElementById('activeModelDesc').textContent = model.desc;
    document.getElementById('activeModelTag').textContent = model.tag;

    document.querySelectorAll('.model-card').forEach((card) => {
        card.classList.toggle('active', card.dataset.id === modelId);
    });

    rebuildSceneModel();
}

document.querySelectorAll('.tab-btn').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
        const target = tabBtn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
            b.classList.toggle('active', b === tabBtn);
            b.setAttribute('aria-selected', b === tabBtn ? 'true' : 'false');
        });
        document.querySelectorAll('.tab-content').forEach((panel) => {
            panel.classList.toggle('active', panel.id === `tab-${target}`);
        });
    });
});

foldSlider.addEventListener('input', (e) => {
    state.autoFold = false;
    autoFoldBtn.classList.remove('playing');
    const val = Number(e.target.value);
    state.fold = val / 100;
    foldPercentBadge.textContent = `${val}%`;
    viewport.setFold(state.fold);
});

autoFoldBtn.addEventListener('click', () => {
    state.autoFold = !state.autoFold;
    autoFoldBtn.classList.toggle('playing', state.autoFold);
    if (state.autoFold && state.fold >= 0.99) state.autoDirection = -1;
    if (state.autoFold && state.fold <= 0.01) state.autoDirection = 1;
});

document.getElementById('resetCamBtn').addEventListener('click', () => viewport.resetCamera());

const toggleWireBtn = document.getElementById('toggleWireBtn');
toggleWireBtn.classList.add('active-toggle');
toggleWireBtn.addEventListener('click', () => {
    state.showCreaseLines = !state.showCreaseLines;
    toggleWireBtn.classList.toggle('active-toggle', state.showCreaseLines);
    viewport.setCreaseVisible(state.showCreaseLines);
});

['inputLength', 'inputWidth', 'inputHeight'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => {
        const l = Math.max(8, Math.min(60, Number(document.getElementById('inputLength').value) || 20));
        const w = Math.max(8, Math.min(60, Number(document.getElementById('inputWidth').value) || 15));
        const h = Math.max(3, Math.min(40, Number(document.getElementById('inputHeight').value) || 8));
        state.dims = { l, w, h };
        rebuildSceneModel();
    });
});

document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.materialKey = btn.dataset.mat;
        document.querySelectorAll('.swatch-btn').forEach((b) => {
            b.classList.toggle('active', b === btn);
        });
        rebuildSceneModel();
    });
});

const logoUploadInput = document.getElementById('logoUploadInput');
const clearLogoBtn = document.getElementById('clearLogoBtn');

logoUploadInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
            if (state.logoTexture) state.logoTexture.dispose();
            const tex = new THREE.Texture(img);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.needsUpdate = true;
            state.logoTexture = tex;
            clearLogoBtn.hidden = false;
            rebuildSceneModel();
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
});

clearLogoBtn.addEventListener('click', () => {
    if (state.logoTexture) {
        state.logoTexture.dispose();
        state.logoTexture = null;
    }
    logoUploadInput.value = '';
    clearLogoBtn.hidden = true;
    rebuildSceneModel();
});

let lastTime = performance.now();
function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (state.autoFold) {
        state.fold += state.autoDirection * dt * 0.38;
        if (state.fold >= 1) {
            state.fold = 1;
            state.autoDirection = -1;
        } else if (state.fold <= 0) {
            state.fold = 0;
            state.autoDirection = 1;
        }
        const pct = Math.round(state.fold * 100);
        foldSlider.value = pct;
        foldPercentBadge.textContent = `${pct}%`;
        viewport.setFold(state.fold);
    }

    viewport.renderFrame();
}

renderModelCards();
selectModel('mailer-box');
loaderOverlay.classList.add('hidden');
requestAnimationFrame(animate);
