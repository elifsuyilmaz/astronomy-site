// Space Animation using Three.js
class SpaceScene {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container || typeof THREE === 'undefined') {
            console.warn('Container not found or Three.js not loaded');
            return;
        }

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.stars = null;
        this.planets = [];

        this.init();
        this.createStars();
        this.createPlanets();
        this.animate();
        this.handleResize();
    }

    init() {
        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            1000
        );
        this.camera.position.z = 5;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
    }

    createStars() {
        const starGeometry = new THREE.BufferGeometry();
        const starCount = 3000;
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const sizes = new Float32Array(starCount);

        for (let i = 0; i < starCount * 3; i += 3) {
            // Position
            positions[i] = (Math.random() - 0.5) * 100;
            positions[i + 1] = (Math.random() - 0.5) * 100;
            positions[i + 2] = (Math.random() - 0.5) * 100;

            // Color (mix of white, blue, and purple)
            const colorChoice = Math.random();
            if (colorChoice < 0.6) {
                // White stars
                colors[i] = 1;
                colors[i + 1] = 1;
                colors[i + 2] = 1;
            } else if (colorChoice < 0.8) {
                // Blue stars
                colors[i] = 0.4;
                colors[i + 1] = 0.6;
                colors[i + 2] = 1;
            } else {
                // Purple stars
                colors[i] = 0.8;
                colors[i + 1] = 0.4;
                colors[i + 2] = 1;
            }

            // Size
            sizes[i / 3] = Math.random() * 2;
        }

        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        starGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const starMaterial = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            sizeAttenuation: true
        });

        this.stars = new THREE.Points(starGeometry, starMaterial);
        this.scene.add(this.stars);
    }

    createPlanets() {
        // Create a few planets with different colors
        const planetData = [
            { radius: 0.5, color: 0x667eea, position: { x: -8, y: 3, z: -10 } },
            { radius: 0.7, color: 0xf093fb, position: { x: 8, y: -2, z: -15 } },
            { radius: 0.4, color: 0x4facfe, position: { x: -5, y: -4, z: -12 } }
        ];

        planetData.forEach(data => {
            const geometry = new THREE.SphereGeometry(data.radius, 32, 32);
            const material = new THREE.MeshBasicMaterial({
                color: data.color,
                transparent: true,
                opacity: 0.6
            });
            const planet = new THREE.Mesh(geometry, material);
            planet.position.set(data.position.x, data.position.y, data.position.z);

            // Add glow effect
            const glowGeometry = new THREE.SphereGeometry(data.radius * 1.2, 32, 32);
            const glowMaterial = new THREE.MeshBasicMaterial({
                color: data.color,
                transparent: true,
                opacity: 0.2
            });
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            planet.add(glow);

            this.planets.push(planet);
            this.scene.add(planet);
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Rotate stars slowly
        if (this.stars) {
            this.stars.rotation.y += 0.0002;
            this.stars.rotation.x += 0.0001;
        }

        // Rotate planets
        this.planets.forEach((planet, index) => {
            planet.rotation.y += 0.001 * (index + 1);
            planet.rotation.x += 0.0005 * (index + 1);

            // Subtle floating animation
            planet.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001;
        });

        // Mouse parallax effect
        if (this.mouseX !== undefined && this.mouseY !== undefined) {
            this.camera.position.x += (this.mouseX * 0.5 - this.camera.position.x) * 0.05;
            this.camera.position.y += (this.mouseY * -0.5 - this.camera.position.y) * 0.05;
        }

        this.renderer.render(this.scene, this.camera);
    }

    handleResize() {
        window.addEventListener('resize', () => {
            if (!this.container) return;

            const width = this.container.clientWidth;
            const height = this.container.clientHeight;

            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(width, height);
        });

        // Mouse move for parallax
        document.addEventListener('mousemove', (event) => {
            this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = (event.clientY / window.innerHeight) * 2 - 1;
        });
    }
}

// Initialize space scene when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new SpaceScene('space-canvas');
    });
} else {
    new SpaceScene('space-canvas');
}
