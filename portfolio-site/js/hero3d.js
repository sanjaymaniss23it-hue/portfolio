// ═══════════════════════════════════════════
//  Hero 3D Background — Minimalist Black & White
// ═══════════════════════════════════════════
(function () {
    const canvas = document.getElementById('hero-3d-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    // ── Renderer ──
    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    function getSize() {
        return {
            w: canvas.parentElement.clientWidth,
            h: canvas.parentElement.clientHeight,
        };
    }

    const size = getSize();
    renderer.setSize(size.w, size.h);

    // ── Scene & Camera ──
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a23, 10, 80);

    const camera = new THREE.PerspectiveCamera(55, size.w / size.h, 0.1, 1000);
    camera.position.z = 35;

    // ── Lighting ──
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    const light1 = new THREE.PointLight(0xffffff, 1.2, 100);
    light1.position.set(20, 20, 20);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xaaaaaa, 0.8, 100);
    light2.position.set(-20, -15, 15);
    scene.add(light2);

    const light3 = new THREE.PointLight(0x777777, 0.5, 80);
    light3.position.set(0, 25, -15);
    scene.add(light3);

    // ── Create Floating Shapes ──
    const shapes = [];

    function createMaterial(wireframe) {
        return new THREE.MeshPhongMaterial({
            color: 0xffffff,
            emissive: 0x333333,
            emissiveIntensity: wireframe ? 0.3 : 0.05,
            wireframe,
            transparent: true,
            opacity: wireframe ? 0.25 : 0.03,
            shininess: 90,
        });
    }

    const shapeData = [
        { geo: () => new THREE.IcosahedronGeometry(2.5, 1), pos: [-14, 8, -8] },
        { geo: () => new THREE.OctahedronGeometry(2, 0), pos: [16, -6, -10] },
        { geo: () => new THREE.TorusGeometry(2.5, 0.6, 16, 40), pos: [10, 10, -14] },
        { geo: () => new THREE.DodecahedronGeometry(1.8, 0), pos: [-10, -9, -5] },
        { geo: () => new THREE.BoxGeometry(2.2, 2.2, 2.2), pos: [20, 4, -18] },
        { geo: () => new THREE.TorusKnotGeometry(1.4, 0.4, 64, 12), pos: [-18, 3, -12] },
        { geo: () => new THREE.TetrahedronGeometry(1.6, 0), pos: [-4, 15, -10] },
        { geo: () => new THREE.IcosahedronGeometry(1.2, 0), pos: [6, -14, -8] },
    ];

    shapeData.forEach((item) => {
        const group = new THREE.Group();

        // Wireframe mesh
        const wireGeo = item.geo();
        const wireMat = createMaterial(true);
        const wireMesh = new THREE.Mesh(wireGeo, wireMat);
        group.add(wireMesh);

        // Solid interior
        const solidGeo = item.geo();
        const solidMat = createMaterial(false);
        const solidMesh = new THREE.Mesh(solidGeo, solidMat);
        group.add(solidMesh);

        group.position.set(...item.pos);
        scene.add(group);

        shapes.push({
            group,
            rotSpeed: {
                x: (Math.random() - 0.5) * 0.006,
                y: (Math.random() - 0.5) * 0.006,
                z: (Math.random() - 0.5) * 0.003,
            },
            floatSpeed: 0.25 + Math.random() * 0.4,
            floatOffset: Math.random() * Math.PI * 2,
            baseY: item.pos[1],
        });
    });

    // ── Particle Starfield ──
    const particleCount = 600;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 100;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 2] = -Math.random() * 50 - 5;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particlesMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.07,
        transparent: true,
        opacity: 0.35,
        sizeAttenuation: true,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // ── Network Lines (Subtle) ──
    const lineMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.03
    });

    const numLines = 15;
    const points = [];
    for (let i = 0; i < numLines; i++) {
        points.push(new THREE.Vector3(
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 40,
            (Math.random() - 0.5) * 20 - 10
        ));
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineMesh);

    // ── Mouse Tracking ──
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    window.addEventListener('mousemove', (e) => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // ── Animation Loop ──
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Smooth mouse interpolation
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;

        // Camera parallax
        camera.position.x = mouse.x * 2.5;
        camera.position.y = -mouse.y * 1.8;
        camera.lookAt(0, 0, 0);

        // Animate shapes
        shapes.forEach((s) => {
            s.group.rotation.x += s.rotSpeed.x;
            s.group.rotation.y += s.rotSpeed.y;
            s.group.rotation.z += s.rotSpeed.z;

            s.group.position.y = s.baseY + Math.sin(t * s.floatSpeed + s.floatOffset) * 1.2;
        });

        // Drift particles
        particles.rotation.y = t * 0.01;
        particles.rotation.x = t * 0.005;

        // Drift lines very slowly
        lineMesh.rotation.y = -t * 0.005;

        renderer.render(scene, camera);
    }

    animate();

    // ── Resize ──
    window.addEventListener('resize', () => {
        const s = getSize();
        camera.aspect = s.w / s.h;
        camera.updateProjectionMatrix();
        renderer.setSize(s.w, s.h);
    });
})();
