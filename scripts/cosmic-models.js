// Cosmic Models Interactive 3D Scenes

// Solar System Simulation
class SolarSystemModel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container || typeof THREE === 'undefined') return;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.planets = [];
        this.animationId = null;
        this.isPlaying = false;
        this.speed = 1;
        this.time = 0;

        this.init();
        this.createSun();
        this.createPlanets();
        this.setupControls();
        this.animate();
    }

    init() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
        this.camera.position.set(0, 30, 50);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xffffff, 2, 100);
        this.scene.add(pointLight);
    }

    createSun() {
        const geometry = new THREE.SphereGeometry(3, 32, 32);
        const material = new THREE.MeshBasicMaterial({ color: 0xfdb813 });
        const sun = new THREE.Mesh(geometry, material);

        const glowGeometry = new THREE.SphereGeometry(3.5, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0xfdb813,
            transparent: true,
            opacity: 0.3
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        sun.add(glow);

        this.scene.add(sun);
    }

    createPlanets() {
        const planetData = [
            { name: 'Merkür', radius: 0.4, distance: 7, color: 0xb8b8b8, speed: 4.15 },
            { name: 'Venüs', radius: 0.9, distance: 10, color: 0xffd89c, speed: 1.62 },
            { name: 'Dünya', radius: 1, distance: 14, color: 0x4facfe, speed: 1 },
            { name: 'Mars', radius: 0.5, distance: 18, color: 0xff6b6b, speed: 0.53 },
            { name: 'Jüpiter', radius: 2.2, distance: 26, color: 0xf5c797, speed: 0.08 },
            { name: 'Satürn', radius: 1.8, distance: 34, color: 0xf4d58d, speed: 0.03 },
            { name: 'Uranüs', radius: 1.2, distance: 40, color: 0x7dd3c0, speed: 0.01 },
            { name: 'Neptün', radius: 1.1, distance: 46, color: 0x5271ff, speed: 0.006 }
        ];

        planetData.forEach(data => {
            const geometry = new THREE.SphereGeometry(data.radius, 32, 32);
            const material = new THREE.MeshStandardMaterial({ color: data.color });
            const planet = new THREE.Mesh(geometry, material);

            const orbitGeometry = new THREE.RingGeometry(data.distance - 0.1, data.distance + 0.1, 64);
            const orbitMaterial = new THREE.MeshBasicMaterial({
                color: 0xffffff,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.2
            });
            const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
            orbit.rotation.x = Math.PI / 2;
            this.scene.add(orbit);

            this.planets.push({ mesh: planet, distance: data.distance, speed: data.speed, angle: Math.random() * Math.PI * 2 });
            this.scene.add(planet);
        });
    }

    setupControls() {
        document.getElementById('solar-play')?.addEventListener('click', () => this.play());
        document.getElementById('solar-pause')?.addEventListener('click', () => this.pause());
        document.getElementById('solar-reset')?.addEventListener('click', () => this.reset());
        document.getElementById('solar-speed')?.addEventListener('input', (e) => {
            this.speed = parseFloat(e.target.value);
        });

        window.addEventListener('resize', () => this.onResize());
    }

    play() { this.isPlaying = true; }
    pause() { this.isPlaying = false; }
    reset() {
        this.time = 0;
        this.planets.forEach(p => p.angle = Math.random() * Math.PI * 2);
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        if (this.isPlaying) {
            this.time += 0.01 * this.speed;
            this.planets.forEach(planet => {
                planet.angle += planet.speed * 0.01 * this.speed;
                planet.mesh.position.x = Math.cos(planet.angle) * planet.distance;
                planet.mesh.position.z = Math.sin(planet.angle) * planet.distance;
                planet.mesh.rotation.y += 0.02;
            });
        }

        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}

// Galaxy Model
class GalaxyModel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container || typeof THREE === 'undefined') return;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.galaxy = null;
        this.isRotating = true;
        this.rotationSpeed = 0.5;

        this.init();
        this.createGalaxy();
        this.setupControls();
        this.animate();
    }

    init() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
        this.camera.position.set(0, 20, 50);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
    }

    createGalaxy() {
        const particles = 15000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particles * 3);
        const colors = new Float32Array(particles * 3);

        for (let i = 0; i < particles * 3; i += 3) {
            const radius = Math.random() * 25 + 5;
            const spinAngle = radius * 0.3;
            const branchAngle = ((i / 3) % 4) * (Math.PI * 2) / 4;

            const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 2;
            const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5;
            const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 2;

            positions[i] = Math.cos(branchAngle + spinAngle) * radius + randomX;
            positions[i + 1] = randomY;
            positions[i + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

            const mixedColor = new THREE.Color();
            const innerColor = new THREE.Color('#667eea');
            const outerColor = new THREE.Color('#f093fb');
            mixedColor.lerpColors(innerColor, outerColor, radius / 30);

            colors[i] = mixedColor.r;
            colors[i + 1] = mixedColor.g;
            colors[i + 2] = mixedColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.3,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexColors: true,
            transparent: true
        });

        this.galaxy = new THREE.Points(geometry, material);
        this.scene.add(this.galaxy);
    }

    setupControls() {
        document.getElementById('galaxy-rotate')?.addEventListener('click', () => this.isRotating = true);
        document.getElementById('galaxy-stop')?.addEventListener('click', () => this.isRotating = false);
        document.getElementById('galaxy-speed')?.addEventListener('input', (e) => {
            this.rotationSpeed = parseFloat(e.target.value);
        });

        window.addEventListener('resize', () => this.onResize());
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.isRotating && this.galaxy) {
            this.galaxy.rotation.y += 0.001 * this.rotationSpeed;
        }

        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}

// Black Hole Model
class BlackHoleModel {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container || typeof THREE === 'undefined') return;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.accretionDisk = null;
        this.isAnimating = false;

        this.init();
        this.createBlackHole();
        this.setupControls();
        this.animate();
    }

    init() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
        this.camera.position.set(0, 15, 30);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
    }

    createBlackHole() {
        // Black hole sphere
        const bhGeometry = new THREE.SphereGeometry(3, 32, 32);
        const bhMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const blackHole = new THREE.Mesh(bhGeometry, bhMaterial);
        this.scene.add(blackHole);

        // Event horizon glow
        const glowGeometry = new THREE.SphereGeometry(3.5, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0xff6b00,
            transparent: true,
            opacity: 0.4
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        this.scene.add(glow);

        // Accretion disk
        const particles = 5000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particles * 3);
        const colors = new Float32Array(particles * 3);
        const sizes = new Float32Array(particles);

        for (let i = 0; i < particles * 3; i += 3) {
            const radius = 4 + Math.random() * 15;
            const angle = Math.random() * Math.PI * 2;

            positions[i] = Math.cos(angle) * radius;
            positions[i + 1] = (Math.random() - 0.5) * 0.5;
            positions[i + 2] = Math.sin(angle) * radius;

            const color = new THREE.Color();
            color.setHSL(0.05 + Math.random() * 0.1, 1, 0.5 + Math.random() * 0.3);
            colors[i] = color.r;
            colors[i + 1] = color.g;
            colors[i + 2] = color.b;

            sizes[i / 3] = Math.random() * 0.5 + 0.2;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 0.3,
            sizeAttenuation: true,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        this.accretionDisk = new THREE.Points(geometry, material);
        this.scene.add(this.accretionDisk);
    }

    setupControls() {
        document.getElementById('blackhole-start')?.addEventListener('click', () => this.isAnimating = true);
        document.getElementById('blackhole-pause')?.addEventListener('click', () => this.isAnimating = false);
        window.addEventListener('resize', () => this.onResize());
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.isAnimating && this.accretionDisk) {
            this.accretionDisk.rotation.y += 0.005;
        }

        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}

// Initialize models when page loads
document.addEventListener('DOMContentLoaded', () => {
    if (typeof THREE !== 'undefined') {
        new SolarSystemModel('solar-system-canvas');
        new GalaxyModel('galaxy-canvas');
        new BlackHoleModel('blackhole-canvas');
    }
});
