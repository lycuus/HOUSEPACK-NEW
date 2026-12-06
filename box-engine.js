import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const BOX_MODELS = [
    {
        id: 'dus-nasi',
        name: 'Dus Nasi Kuncian',
        tag: 'Tanpa lem',
        desc: 'Karton lipat dengan kuncian sudut dan lidah pengunci depan, ideal untuk kemasan makanan & catering.',
        defaultDims: { l: 20, w: 20, h: 7 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="20" y="22" width="24" height="18" fill="#e2e8f0"/>
            <rect x="20" y="10" width="24" height="12" fill="#f8fafc"/>
            <rect x="22" y="4" width="20" height="6" rx="1.5" fill="#cbd5e1"/>
            <rect x="20" y="40" width="24" height="10" fill="#f8fafc"/>
            <rect x="10" y="22" width="10" height="18" fill="#f8fafc"/>
            <rect x="44" y="22" width="10" height="18" fill="#f8fafc"/>
            <rect x="12" y="16" width="8" height="6" stroke-dasharray="2 1.5"/>
            <rect x="44" y="16" width="8" height="6" stroke-dasharray="2 1.5"/>
        </svg>`
    },
    {
        id: 'mailer-box',
        name: 'Mailer Box',
        tag: 'Corrugated',
        desc: 'Kardus pengiriman e-commerce dengan dinding depan ganda dan penutup telinga pengunci yang kokoh.',
        defaultDims: { l: 25, w: 20, h: 8 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/>
            <rect x="20" y="8" width="24" height="16" fill="#f8fafc"/>
            <path d="M22 4h20l-2 4H24l-2-4z" fill="#cbd5e1"/>
            <rect x="10" y="24" width="10" height="16" fill="#f8fafc"/>
            <rect x="44" y="24" width="10" height="16" fill="#f8fafc"/>
            <rect x="20" y="40" width="24" height="10" fill="#f8fafc"/>
            <rect x="20" y="50" width="24" height="8" stroke-dasharray="2 1.5"/>
        </svg>`
    },
    {
        id: 'straight-tuck',
        name: 'Straight Tuck End',
        tag: 'Folding Carton',
        desc: 'Tutup atas dan bawah melipat ke arah yang sama, memberi tampilan depan yang bersih untuk produk retail.',
        defaultDims: { l: 12, w: 8, h: 20 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="12" y="20" width="12" height="24" fill="#f8fafc"/>
            <rect x="24" y="20" width="14" height="24" fill="#e2e8f0"/>
            <rect x="38" y="20" width="12" height="24" fill="#f8fafc"/>
            <rect x="50" y="20" width="8" height="24" stroke-dasharray="2 1.5"/>
            <rect x="24" y="10" width="14" height="10" fill="#f8fafc"/>
            <path d="M26 5h10v5H26z" fill="#cbd5e1"/>
            <rect x="24" y="44" width="14" height="10" fill="#f8fafc"/>
            <path d="M26 54h10v5H26z" fill="#cbd5e1"/>
        </svg>`
    },
    {
        id: 'reverse-tuck',
        name: 'Reverse Tuck End',
        tag: 'Hemat Bahan',
        desc: 'Tutup atas dan tutup bawah berada di sisi berlawanan agar tata letak cetak lebih efisien.',
        defaultDims: { l: 12, w: 8, h: 20 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="10" y="20" width="12" height="24" fill="#f8fafc"/>
            <rect x="22" y="20" width="14" height="24" fill="#e2e8f0"/>
            <rect x="36" y="20" width="12" height="24" fill="#f8fafc"/>
            <rect x="48" y="20" width="10" height="24" fill="#f1f5f9"/>
            <rect x="22" y="10" width="14" height="10" fill="#f8fafc"/>
            <path d="M24 5h10v5H24z" fill="#cbd5e1"/>
            <rect x="48" y="44" width="10" height="10" fill="#f8fafc"/>
            <path d="M49 54h8v5h-8z" fill="#cbd5e1"/>
        </svg>`
    },
    {
        id: 'snap-lock',
        name: 'Snap Lock Bottom',
        tag: 'Dasar Kuat',
        desc: 'Bagian bawah saling mengunci (1-2-3 bottom) sehingga aman menahan produk botol, kosmetik, atau alat.',
        defaultDims: { l: 12, w: 10, h: 18 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="10" y="18" width="10" height="22" fill="#f8fafc"/>
            <rect x="20" y="18" width="14" height="22" fill="#e2e8f0"/>
            <rect x="34" y="18" width="10" height="22" fill="#f8fafc"/>
            <rect x="44" y="18" width="14" height="22" fill="#f1f5f9"/>
            <rect x="20" y="8" width="14" height="10" fill="#f8fafc"/>
            <path d="M10 40h10l2 9h-10zM20 40h14l-2 12H22zM34 40h10l-2 9h-6zM44 40h14l-3 11H47z" fill="#cbd5e1"/>
        </svg>`
    },
    {
        id: 'sleeve-tray',
        name: 'Sleeve + Tray',
        tag: 'Premium',
        desc: 'Kombinasi laci dalam (tray) dan selongsong luar (sleeve) yang digeser, cocok untuk gift set & kue.',
        defaultDims: { l: 22, w: 14, h: 6 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="6" y="20" width="24" height="22" fill="#e2e8f0"/>
            <rect x="10" y="13" width="16" height="7" fill="#f8fafc"/>
            <rect x="10" y="42" width="16" height="7" fill="#f8fafc"/>
            <rect x="36" y="18" width="22" height="26" fill="#cbd5e1"/>
            <line x1="36" y1="26" x2="58" y2="26" stroke-dasharray="2 1.5"/>
            <line x1="36" y1="36" x2="58" y2="36" stroke-dasharray="2 1.5"/>
        </svg>`
    },
    {
        id: 'tutup-dasar',
        name: 'Kotak Tutup-Dasar',
        tag: 'Two-Piece',
        desc: 'Terdiri dari badan bawah dan tutup terpisah yang menutup penuh, cocok untuk sepatu, baju, atau hampers.',
        defaultDims: { l: 26, w: 20, h: 9 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="8" y="22" width="20" height="20" fill="#e2e8f0"/>
            <rect x="8" y="14" width="20" height="8" fill="#f8fafc"/>
            <rect x="8" y="42" width="20" height="8" fill="#f8fafc"/>
            <rect x="36" y="20" width="22" height="24" fill="#cbd5e1"/>
            <rect x="36" y="14" width="22" height="6" fill="#f8fafc"/>
            <rect x="36" y="44" width="22" height="6" fill="#f8fafc"/>
        </svg>`
    },
    {
        id: 'lunch-box',
        name: 'Lunch Box',
        tag: 'Food Grade',
        desc: 'Box makanan dengan dinding miring (tapered) dan penutup kuncian praktis anti-tumpah.',
        defaultDims: { l: 18, w: 13, h: 7 },
        svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#334155" stroke-width="1.6">
            <rect x="20" y="24" width="24" height="16" fill="#e2e8f0"/>
            <path d="M20 24l-8-2v20l8-2z" fill="#f8fafc"/>
            <path d="M44 24l8-2v20l-8-2z" fill="#f8fafc"/>
            <path d="M18 12h28l-2 12H20z" fill="#f8fafc"/>
            <rect x="20" y="40" width="24" height="10" fill="#f8fafc"/>
        </svg>`
    }
];

export const MATERIAL_PRESETS = {
    kraft: { outer: 0xc49a6c, inner: 0xb08455, edge: 0x6f4e2e, roughness: 0.88 },
    ivory: { outer: 0xf6f3eb, inner: 0xe6e1d6, edge: 0x94a3b8, roughness: 0.65 },
    blueprint: { outer: 0x749df6, inner: 0x5c85e2, edge: 0x1e40af, roughness: 0.55 },
    black: { outer: 0x2b2d30, inner: 0x1f2124, edge: 0x64748b, roughness: 0.8 }
};

function smoothRange(t, start, end) {
    if (t <= start) return 0;
    if (t >= end) return 1;
    const x = (t - start) / (end - start);
    return x * x * (3 - 2 * x);
}

/**
 * Menginisialisasi scene Three.js studio untuk container HTML tertentu
 */
export function createPackagingViewport(container, opts = {}) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        42,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
    );
    const defaultCam = opts.cameraPos || [3.8, 3.4, 4.6];
    camera.position.set(defaultCam[0], defaultCam[1], defaultCam[2]);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.6;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.49;

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd6cbb8, 1.05);
    scene.add(hemiLight);

    const mainLight = new THREE.DirectionalLight(0xfffaf0, 1.35);
    mainLight.position.set(4, 7, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 20;
    mainLight.shadow.camera.left = -4;
    mainLight.shadow.camera.right = 4;
    mainLight.shadow.camera.top = 4;
    mainLight.shadow.camera.bottom = -4;
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xeef5ff, 0.45);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.ShadowMaterial({ opacity: 0.12 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.04;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    let activeAssembly = null;
    const disposableResources = [];
    const trackResource = (res) => {
        disposableResources.push(res);
        return res;
    };

    function clearAssembly() {
        if (activeAssembly) {
            scene.remove(activeAssembly.root);
            activeAssembly = null;
        }
        while (disposableResources.length > 0) {
            const res = disposableResources.pop();
            if (res && typeof res.dispose === 'function') res.dispose();
        }
    }

    function createMaterials(materialKey, logoTexture) {
        const preset = MATERIAL_PRESETS[materialKey] || MATERIAL_PRESETS.kraft;
        const outerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.outer,
            roughness: preset.roughness,
            metalness: 0.03
        }));
        const innerMat = trackResource(new THREE.MeshStandardMaterial({
            color: preset.inner,
            roughness: Math.min(preset.roughness + 0.08, 1),
            metalness: 0.02
        }));
        const edgeMat = trackResource(new THREE.LineBasicMaterial({
            color: preset.edge,
            transparent: true,
            opacity: 0.65
        }));
        let logoTopMat = outerMat;
        if (logoTexture) {
            logoTopMat = trackResource(new THREE.MeshStandardMaterial({
                color: 0xffffff,
                map: logoTexture,
                roughness: preset.roughness * 0.9,
                metalness: 0.02
            }));
        }
        return { outerMat, innerMat, edgeMat, logoTopMat };
    }

    function makeCardboardPanel(width, depth, thickness, mats, showCreaseLines, isLogoSurface = false) {
        const geo = trackResource(new THREE.BoxGeometry(width, thickness, depth));
        const topFace = isLogoSurface ? mats.logoTopMat : mats.outerMat;
        const mesh = new THREE.Mesh(geo, [
            mats.innerMat, mats.innerMat, topFace, mats.innerMat, mats.innerMat, mats.innerMat
        ]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const edgesGeo = trackResource(new THREE.EdgesGeometry(geo));
        const lines = new THREE.LineSegments(edgesGeo, mats.edgeMat);
        lines.name = 'panel-edge';
        lines.visible = showCreaseLines;
        mesh.add(lines);
        return mesh;
    }

    function attachFlap(parentNode, parentW, parentD, childW, childD, edge, thickness, mats, showCreaseLines, optsArg = {}) {
        const pivot = new THREE.Group();
        const mesh = makeCardboardPanel(childW, childD, thickness, mats, showCreaseLines, optsArg.isLogoSurface);

        if (edge === 'front') {
            pivot.position.set(0, 0, parentD / 2);
            mesh.position.set(0, 0, childD / 2);
        } else if (edge === 'back') {
            pivot.position.set(0, 0, -parentD / 2);
            mesh.position.set(0, 0, -childD / 2);
        } else if (edge === 'right') {
            pivot.position.set(parentW / 2, 0, 0);
            mesh.position.set(childW / 2, 0, 0);
        } else if (edge === 'left') {
            pivot.position.set(-parentW / 2, 0, 0);
            mesh.position.set(-childW / 2, 0, 0);
        }

        pivot.add(mesh);
        parentNode.add(pivot);

        return {
            pivot,
            mesh,
            setFoldAngle(rad) {
                if (edge === 'front') pivot.rotation.x = -rad;
                else if (edge === 'back') pivot.rotation.x = rad;
                else if (edge === 'right') pivot.rotation.z = rad;
                else if (edge === 'left') pivot.rotation.z = -rad;
            }
        };
    }

    function buildBox({ modelId, dims, materialKey = 'kraft', showCreaseLines = true, logoTexture = null, fold = 0.35 }) {
        clearAssembly();

        const scale = 0.1;
        const L = dims.l * scale;
        const W = dims.w * scale;
        const H = dims.h * scale;
        const t = modelId === 'mailer-box' ? 0.032 : 0.022;

        const mats = createMaterials(materialKey, logoTexture);
        const root = new THREE.Group();
        let updateFn = () => {};
        let flatW = dims.l + dims.h * 2;
        let flatH = dims.w * 2 + dims.h * 2;

        const addF = (p, pw, pd, cw, cd, edge, extra = {}) =>
            attachFlap(p, pw, pd, cw, cd, edge, t, mats, showCreaseLines, extra);

        if (modelId === 'mailer-box') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const earDepth = Math.min(H * 0.85, W * 0.35);
            const leftEarF = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const leftEarB = addF(leftWall.mesh, H, W, H * 0.9, earDepth, 'back');
            const rightEarF = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'front');
            const rightEarB = addF(rightWall.mesh, H, W, H * 0.9, earDepth, 'back');

            const frontOuter = addF(root, L, W, L, H, 'front');
            const frontTopStrip = addF(frontOuter.mesh, L, H, L, t * 2.2, 'front');
            const frontInner = addF(frontTopStrip.mesh, L, t * 2.2, L * 0.98, H * 0.94, 'front');

            const backWall = addF(root, L, W, L, H, 'back');
            const topLid = addF(backWall.mesh, L, H, L, W, 'back', { isLogoSurface: true });
            const tuckFlap = addF(topLid.mesh, L, W, L * 0.95, H * 0.72, 'back');
            const lidWingL = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'left');
            const lidWingR = addF(topLid.mesh, L, W, H * 0.72, W * 0.82, 'right');

            flatW = dims.l + dims.h * 4;
            flatH = dims.w * 2 + dims.h * 3;

            updateFn = (p) => {
                const pSide = smoothRange(p, 0.0, 0.45);
                const pEar = smoothRange(p, 0.15, 0.55);
                const pFront = smoothRange(p, 0.25, 0.65);
                const pFrontRoll = smoothRange(p, 0.45, 0.80);
                const pBack = smoothRange(p, 0.08, 0.48);
                const pLid = smoothRange(p, 0.52, 0.90);
                const pTuck = smoothRange(p, 0.72, 1.0);

                leftWall.setFoldAngle(pSide * (Math.PI / 2));
                rightWall.setFoldAngle(pSide * (Math.PI / 2));
                leftEarF.setFoldAngle(pEar * (Math.PI / 2));
                leftEarB.setFoldAngle(pEar * (Math.PI / 2));
                rightEarF.setFoldAngle(pEar * (Math.PI / 2));
                rightEarB.setFoldAngle(pEar * (Math.PI / 2));
                frontOuter.setFoldAngle(pFront * (Math.PI / 2));
                frontTopStrip.setFoldAngle(pFrontRoll * (Math.PI / 2));
                frontInner.setFoldAngle(pFrontRoll * (Math.PI / 2));
                backWall.setFoldAngle(pBack * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                tuckFlap.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingL.setFoldAngle(pTuck * (Math.PI / 2));
                lidWingR.setFoldAngle(pTuck * (Math.PI / 2));
            };
        } else if (modelId === 'dus-nasi') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const frontWall = addF(root, L, W, L, H, 'front');
            const leftWall = addF(root, L, W, H, W, 'left');
            const rightWall = addF(root, L, W, H, W, 'right');
            const backWall = addF(root, L, W, L, H, 'back');

            const cornerW = Math.min(H * 0.8, L * 0.22);
            const tabLF = addF(leftWall.mesh, H, W, H * 0.88, cornerW, 'front');
            const tabRF = addF(rightWall.mesh, H, W, H * 0.88, cornerW, 'front');
            const tabLB = addF(leftWall.mesh, H, W, H * 0.88, cornerW, 'back');
            const tabRB = addF(rightWall.mesh, H, W, H * 0.88, cornerW, 'back');

            const topLid = addF(backWall.mesh, L, H, L, W, 'back', { isLogoSurface: true });
            const lockTab = addF(topLid.mesh, L, W, L * 0.72, H * 0.55, 'back');

            flatW = dims.l + dims.h * 2 + 4;
            flatH = dims.w * 2 + dims.h * 2.5;

            updateFn = (p) => {
                const pSides = smoothRange(p, 0.0, 0.5);
                const pTabs = smoothRange(p, 0.25, 0.65);
                const pFront = smoothRange(p, 0.35, 0.72);
                const pLid = smoothRange(p, 0.55, 0.92);
                const pLock = smoothRange(p, 0.78, 1.0);

                leftWall.setFoldAngle(pSides * (Math.PI / 2));
                rightWall.setFoldAngle(pSides * (Math.PI / 2));
                backWall.setFoldAngle(pSides * (Math.PI / 2));
                frontWall.setFoldAngle(pFront * (Math.PI / 2));
                tabLF.setFoldAngle(pTabs * (Math.PI / 2));
                tabRF.setFoldAngle(pTabs * (Math.PI / 2));
                tabLB.setFoldAngle(pTabs * (Math.PI / 2));
                tabRB.setFoldAngle(pTabs * (Math.PI / 2));
                topLid.setFoldAngle(pLid * (Math.PI / 2));
                lockTab.setFoldAngle(pLock * (Math.PI / 2));
            };
        } else if (modelId === 'straight-tuck' || modelId === 'reverse-tuck' || modelId === 'snap-lock') {
            root.add(makeCardboardPanel(L, H, t, mats, showCreaseLines));
            const panelRight = addF(root, L, H, W, H, 'right');
            const panelFront = addF(panelRight.mesh, W, H, L, H, 'right', { isLogoSurface: true });
            const panelLeft = addF(root, L, H, W, H, 'left');
            const glueFlap = addF(panelLeft.mesh, W, H, Math.min(0.25, L * 0.2), H * 0.94, 'left');

            const dustH = Math.min(W * 0.6, H * 0.35);
            const topDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'back');
            const topDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'back');
            const topLid = addF(root, L, H, L, W, 'back');
            const topTuck = addF(topLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'back');

            let botElements = [];
            if (modelId === 'straight-tuck' || modelId === 'reverse-tuck') {
                const botDustL = addF(panelLeft.mesh, W, H, W * 0.92, dustH, 'front');
                const botDustR = addF(panelRight.mesh, W, H, W * 0.92, dustH, 'front');
                const lidParent = modelId === 'straight-tuck' ? root : panelFront.mesh;
                const botLid = addF(lidParent, L, H, L, W, 'front');
                const botTuck = addF(botLid.mesh, L, W, L * 0.94, Math.min(0.32, H * 0.25), 'front');
                botElements = [
                    (p) => botDustL.setFoldAngle(smoothRange(p, 0.45, 0.78) * (Math.PI / 2)),
                    (p) => botDustR.setFoldAngle(smoothRange(p, 0.45, 0.78) * (Math.PI / 2)),
                    (p) => botLid.setFoldAngle(smoothRange(p, 0.62, 0.92) * (Math.PI / 2)),
                    (p) => botTuck.setFoldAngle(smoothRange(p, 0.80, 1.0) * (Math.PI / 2))
                ];
            } else {
                const bBack = addF(root, L, H, L * 0.94, W * 0.68, 'front');
                const bLeft = addF(panelLeft.mesh, W, H, W * 0.92, W * 0.52, 'front');
                const bRight = addF(panelRight.mesh, W, H, W * 0.92, W * 0.52, 'front');
                const bFront = addF(panelFront.mesh, L, H, L * 0.94, W * 0.68, 'front');
                botElements = [
                    (p) => bBack.setFoldAngle(smoothRange(p, 0.42, 0.70) * (Math.PI / 2)),
                    (p) => bLeft.setFoldAngle(smoothRange(p, 0.52, 0.80) * (Math.PI / 2)),
                    (p) => bRight.setFoldAngle(smoothRange(p, 0.56, 0.84) * (Math.PI / 2)),
                    (p) => bFront.setFoldAngle(smoothRange(p, 0.68, 0.96) * (Math.PI / 2))
                ];
            }

            flatW = (dims.l + dims.w) * 2 + 2;
            flatH = dims.h + dims.w * 2 + 4;

            updateFn = (p) => {
                const pTube = smoothRange(p, 0.0, 0.5);
                const pGlue = smoothRange(p, 0.15, 0.55);
                const pDust = smoothRange(p, 0.45, 0.78);
                const pTop = smoothRange(p, 0.62, 0.92);
                const pTuck = smoothRange(p, 0.80, 1.0);

                panelRight.setFoldAngle(pTube * (Math.PI / 2));
                panelFront.setFoldAngle(pTube * (Math.PI / 2));
                panelLeft.setFoldAngle(pTube * (Math.PI / 2));
                glueFlap.setFoldAngle(pGlue * (Math.PI / 2));
                topDustL.setFoldAngle(pDust * (Math.PI / 2));
                topDustR.setFoldAngle(pDust * (Math.PI / 2));
                topLid.setFoldAngle(pTop * (Math.PI / 2));
                topTuck.setFoldAngle(pTuck * (Math.PI / 2));
                botElements.forEach((fn) => fn(p));

                const pStand = smoothRange(p, 0.35, 0.95);
                root.rotation.x = pStand * (Math.PI / 2);
                root.position.y = pStand * (H / 2);
            };
        } else if (modelId === 'sleeve-tray') {
            const trayGroup = new THREE.Group();
            const sleeveGroup = new THREE.Group();
            root.add(trayGroup, sleeveGroup);

            trayGroup.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const tFront = addF(trayGroup, L, W, L, H, 'front');
            const tBack = addF(trayGroup, L, W, L, H, 'back');
            const tLeft = addF(trayGroup, L, W, H, W, 'left');
            const tRight = addF(trayGroup, L, W, H, W, 'right');

            const sW = W * 1.04;
            const sH = H * 1.06;
            const sL = L * 1.02;
            sleeveGroup.add(makeCardboardPanel(sL, sW, t, mats, showCreaseLines));
            const sBack = addF(sleeveGroup, sL, sW, sL, sH, 'back');
            const sTop = addF(sBack.mesh, sL, sH, sL, sW, 'back', { isLogoSurface: true });
            const sFront = addF(sTop.mesh, sL, sW, sL, sH, 'back');

            flatW = dims.l * 2 + dims.h * 2 + 5;
            flatH = dims.w * 2 + dims.h * 2;

            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.65);
                const pSlide = smoothRange(p, 0.62, 1.0);
                const angle = pFold * (Math.PI / 2);

                tFront.setFoldAngle(angle);
                tBack.setFoldAngle(angle);
                tLeft.setFoldAngle(angle);
                tRight.setFoldAngle(angle);
                sBack.setFoldAngle(angle);
                sTop.setFoldAngle(angle);
                sFront.setFoldAngle(angle);

                const spreadX = (L * 0.72) * (1 - pSlide);
                trayGroup.position.x = -spreadX;
                sleeveGroup.position.x = spreadX;
                sleeveGroup.position.y = -t * 0.8;
            };
        } else if (modelId === 'tutup-dasar') {
            const baseGroup = new THREE.Group();
            const lidGroup = new THREE.Group();
            root.add(baseGroup, lidGroup);

            const baseH = H * 0.85;
            const lidH = H * 0.48;
            const lidL = L * 1.05;
            const lidW = W * 1.05;

            baseGroup.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const bF = addF(baseGroup, L, W, L, baseH, 'front');
            const bB = addF(baseGroup, L, W, L, baseH, 'back');
            const bL = addF(baseGroup, L, W, baseH, W, 'left');
            const bR = addF(baseGroup, L, W, baseH, W, 'right');

            lidGroup.add(makeCardboardPanel(lidL, lidW, t, mats, showCreaseLines, true));
            const lF = addF(lidGroup, lidL, lidW, lidL, lidH, 'front');
            const lB = addF(lidGroup, lidL, lidW, lidL, lidH, 'back');
            const lL = addF(lidGroup, lidL, lidW, lidH, lidW, 'left');
            const lR = addF(lidGroup, lidL, lidW, lidH, lidW, 'right');

            flatW = dims.l * 2 + dims.h * 3 + 4;
            flatH = dims.w + dims.h * 2;

            updateFn = (p) => {
                const pFold = smoothRange(p, 0.0, 0.55);
                const pFlip = smoothRange(p, 0.5, 0.8);
                const pClose = smoothRange(p, 0.75, 1.0);

                bF.setFoldAngle(pFold * (Math.PI / 2));
                bB.setFoldAngle(pFold * (Math.PI / 2));
                bL.setFoldAngle(pFold * (Math.PI / 2));
                bR.setFoldAngle(pFold * (Math.PI / 2));
                lF.setFoldAngle(pFold * (Math.PI / 2));
                lB.setFoldAngle(pFold * (Math.PI / 2));
                lL.setFoldAngle(pFold * (Math.PI / 2));
                lR.setFoldAngle(pFold * (Math.PI / 2));

                const spreadX = (L * 0.72) * (1 - pClose);
                baseGroup.position.x = -spreadX;
                lidGroup.position.x = spreadX;
                lidGroup.rotation.x = pFlip * Math.PI;
                lidGroup.position.y = pFlip * (baseH + 0.35) - pClose * 0.32;
            };
        } else if (modelId === 'lunch-box') {
            root.add(makeCardboardPanel(L, W, t, mats, showCreaseLines));
            const taperAngle = 1.34;
            const frontW = addF(root, L, W, L, H, 'front');
            const leftW = addF(root, L, W, H, W, 'left');
            const rightW = addF(root, L, W, H, W, 'right');
            const backW = addF(root, L, W, L, H, 'back');
            const topLid = addF(backW.mesh, L, H, L * 1.12, W * 1.12, 'back', { isLogoSurface: true });
            const frontLock = addF(topLid.mesh, L * 1.12, W * 1.12, L * 0.8, H * 0.45, 'back');

            flatW = dims.l + dims.h * 2.2;
            flatH = dims.w * 2.1 + dims.h * 2;

            updateFn = (p) => {
                const pSides = smoothRange(p, 0.0, 0.55);
                const pLid = smoothRange(p, 0.5, 0.9);
                const pLock = smoothRange(p, 0.78, 1.0);

                frontW.setFoldAngle(pSides * taperAngle);
                leftW.setFoldAngle(pSides * taperAngle);
                rightW.setFoldAngle(pSides * taperAngle);
                backW.setFoldAngle(pSides * taperAngle);
                topLid.setFoldAngle(pLid * (Math.PI - taperAngle));
                frontLock.setFoldAngle(pLock * (Math.PI * 0.48));
            };
        }

        activeAssembly = {
            root,
            updateFold: updateFn,
            flatW: Math.round(flatW),
            flatH: Math.round(flatH)
        };
        scene.add(root);
        activeAssembly.updateFold(fold);
        return activeAssembly;
    }

    function setFold(fold) {
        if (activeAssembly) activeAssembly.updateFold(fold);
    }

    function setCreaseVisible(visible) {
        if (!activeAssembly) return;
        activeAssembly.root.traverse((obj) => {
            if (obj.name === 'panel-edge') obj.visible = visible;
        });
    }

    function resetCamera() {
        camera.position.set(defaultCam[0], defaultCam[1], defaultCam[2]);
        controls.target.set(0, 0.2, 0);
        controls.update();
    }

    function handleResize() {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }

    window.addEventListener('resize', handleResize);

    return {
        buildBox,
        setFold,
        setCreaseVisible,
        resetCamera,
        renderFrame() {
            controls.update();
            renderer.render(scene, camera);
        }
    };
}
