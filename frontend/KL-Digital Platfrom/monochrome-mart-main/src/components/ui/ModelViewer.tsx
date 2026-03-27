import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
// Vite ?url import ensures the asset is bundled and served with the correct hash path
import shoeGlbUrl from "/models/shoe.glb?url";

export interface ModelViewerHandle {
    resetView: () => void;
}

// Collect every Mesh with a MeshStandardMaterial from the loaded shoe model
function collectColorableMeshes(root: THREE.Group): THREE.Mesh[] {
    const meshes: THREE.Mesh[] = [];
    root.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            // Pick meshes that are not the sole/laces (which we keep white/dark)
            // The MaterialsVariantsShoe has three parts: laces, inside, outside_1, outside_2, outside_3
            // We'll recolor anything that isn't explicitly named as sole
            if (mats.some((m) => m instanceof THREE.MeshStandardMaterial)) {
                meshes.push(mesh);
            }
        }
    });
    return meshes;
}

const ModelViewer = forwardRef<ModelViewerHandle, { color?: string; imageUrl?: string }>(
    ({ color = "#8844ff" }, ref) => {
        const mountRef = useRef<HTMLDivElement>(null);
        const controlsRef = useRef<OrbitControls | null>(null);
        const outerMeshesRef = useRef<THREE.Mesh[]>([]);
        const accentLightRef = useRef<THREE.PointLight | null>(null);
        const rimLightRef = useRef<THREE.PointLight | null>(null);

        // Expose resetView to parent
        useImperativeHandle(ref, () => ({
            resetView: () => {
                controlsRef.current?.reset();
            },
        }));

        // Live colour update — no remount needed
        useEffect(() => {
            const c = new THREE.Color(color);
            outerMeshesRef.current.forEach((mesh) => {
                const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                mats.forEach((mat) => {
                    if (mat instanceof THREE.MeshStandardMaterial) {
                        // Only recolor the "outer" meshes (not laces/sole)
                        const name = (mesh.name || "").toLowerCase();
                        const matName = (mat.name || "").toLowerCase();
                        const isSole = name.includes("sole") || matName.includes("sole") || matName.includes("rubber");
                        const isLace = name.includes("lace") || matName.includes("lace") || matName.includes("fabric");
                        const isInner = name.includes("inside") || matName.includes("inside");
                        if (!isSole && !isLace && !isInner) {
                            mat.color.set(c);
                            mat.needsUpdate = true;
                        }
                    }
                });
            });
            if (accentLightRef.current) accentLightRef.current.color.set(new THREE.Color(color));
            if (rimLightRef.current) rimLightRef.current.color.set(new THREE.Color(color));
        }, [color]);

        useEffect(() => {
            const mount = mountRef.current;
            if (!mount) return;

            // ── Scene ──
            const scene = new THREE.Scene();

            // ── Camera ──
            const camera = new THREE.PerspectiveCamera(
                38,
                mount.clientWidth / mount.clientHeight,
                0.01,
                100
            );
            camera.position.set(0, 0.05, 0.55);

            // ── Renderer ──
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(mount.clientWidth, mount.clientHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.4;
            renderer.outputColorSpace = THREE.SRGBColorSpace;
            mount.appendChild(renderer.domElement);

            // ── Studio Lighting ──
            // Ambient fill
            scene.add(new THREE.AmbientLight(0xffffff, 1.2));

            // Key light — front-top-right, warm white
            const keyLight = new THREE.DirectionalLight(0xfff8f0, 3.5);
            keyLight.position.set(0.5, 1.2, 1.0);
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.setScalar(2048);
            keyLight.shadow.camera.near = 0.05;
            keyLight.shadow.camera.far = 10;
            keyLight.shadow.camera.left = -0.8;
            keyLight.shadow.camera.right = 0.8;
            keyLight.shadow.camera.top = 0.8;
            keyLight.shadow.camera.bottom = -0.8;
            keyLight.shadow.bias = -0.001;
            scene.add(keyLight);

            // Fill light — left side, cool blue
            const fillLight = new THREE.DirectionalLight(0xc8ddff, 1.5);
            fillLight.position.set(-1, 0.5, 0.5);
            scene.add(fillLight);

            // Rim/back light — behind, color-matched accent
            const rimLight = new THREE.PointLight(color, 2.5, 3);
            rimLight.position.set(-0.3, 0.4, -0.6);
            scene.add(rimLight);
            rimLightRef.current = rimLight;

            // Under-glow accent
            const accentLight = new THREE.PointLight(color, 1.8, 2);
            accentLight.position.set(0.1, -0.25, 0.5);
            scene.add(accentLight);
            accentLightRef.current = accentLight;

            // ── Shadow floor ──
            const floor = new THREE.Mesh(
                new THREE.PlaneGeometry(4, 4),
                new THREE.ShadowMaterial({ opacity: 0.3 })
            );
            floor.rotation.x = -Math.PI / 2;
            floor.position.y = -0.085;
            floor.receiveShadow = true;
            scene.add(floor);

            // Subtle glow disc on floor
            const glowDisc = new THREE.Mesh(
                new THREE.CircleGeometry(0.22, 64),
                new THREE.MeshBasicMaterial({
                    color: new THREE.Color(color),
                    transparent: true,
                    opacity: 0.12,
                })
            );
            glowDisc.rotation.x = -Math.PI / 2;
            glowDisc.position.y = -0.084;
            scene.add(glowDisc);

            // ── Load GLB Shoe ──
            let shoeRoot: THREE.Group | null = null;

            const dracoLoader = new DRACOLoader();
            dracoLoader.setDecoderPath("/draco/");

            const loader = new GLTFLoader();
            loader.setDRACOLoader(dracoLoader);

            loader.load(
                shoeGlbUrl,
                (gltf) => {
                    shoeRoot = gltf.scene;

                    // Auto-scale: fit inside a ~0.25-unit bounding sphere
                    const box = new THREE.Box3().setFromObject(shoeRoot);
                    const size = box.getSize(new THREE.Vector3());
                    const maxDim = Math.max(size.x, size.y, size.z);
                    const targetSize = 0.22;
                    const scale = targetSize / maxDim;
                    shoeRoot.scale.setScalar(scale);

                    // Centre the model
                    box.setFromObject(shoeRoot);
                    const center = box.getCenter(new THREE.Vector3());
                    shoeRoot.position.sub(center);
                    shoeRoot.position.y += 0.01; // slight lift off floor

                    // Enable shadows and collect colourable meshes
                    const colorable: THREE.Mesh[] = [];
                    shoeRoot.traverse((child) => {
                        const mesh = child as THREE.Mesh;
                        if (mesh.isMesh) {
                            mesh.castShadow = true;
                            mesh.receiveShadow = true;
                            colorable.push(mesh);

                            // Set initial color
                            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                            mats.forEach((mat) => {
                                if (mat instanceof THREE.MeshStandardMaterial) {
                                    const name = (mesh.name || "").toLowerCase();
                                    const matName = (mat.name || "").toLowerCase();
                                    const isSole = name.includes("sole") || matName.includes("sole") || matName.includes("rubber");
                                    const isLace = name.includes("lace") || matName.includes("lace") || matName.includes("fabric");
                                    const isInner = name.includes("inside") || matName.includes("inside");
                                    if (!isSole && !isLace && !isInner) {
                                        mat.color.set(new THREE.Color(color));
                                        mat.needsUpdate = true;
                                    }
                                }
                            });
                        }
                    });
                    outerMeshesRef.current = colorable;

                    // Tilt the shoe for a nice initial view angle
                    shoeRoot.rotation.y = Math.PI * 0.15;

                    scene.add(shoeRoot);
                },
                (_xhr) => { /* progress */ },
                (err) => {
                    console.error("GLB load error:", err);
                    // Fallback: show a simple coloured cube if model fails
                    const fallback = new THREE.Mesh(
                        new THREE.BoxGeometry(0.15, 0.1, 0.08),
                        new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.3, metalness: 0.4 })
                    );
                    scene.add(fallback);
                }
            );

            // ── OrbitControls ──
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.enablePan = false;
            controls.enableDamping = true;
            controls.dampingFactor = 0.06;
            controls.minDistance = 0.15;
            controls.maxDistance = 1.2;
            controls.minPolarAngle = Math.PI * 0.1;
            controls.maxPolarAngle = Math.PI * 0.8;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 1.2;
            controls.saveState();
            controlsRef.current = controls;

            renderer.domElement.addEventListener("pointerdown", () => {
                controls.autoRotate = false;
            });

            // ── Resize ──
            const handleResize = () => {
                if (!mount) return;
                camera.aspect = mount.clientWidth / mount.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(mount.clientWidth, mount.clientHeight);
            };
            window.addEventListener("resize", handleResize);

            // ── Animation loop ──
            let frameId: number;
            const clock = new THREE.Clock();
            const animate = () => {
                frameId = requestAnimationFrame(animate);
                const t = clock.getElapsedTime();
                if (shoeRoot) {
                    shoeRoot.position.y = Math.sin(t * 0.9) * 0.01 + 0.01;
                }
                // Pulse glow disc colour (already set to color, just breathe opacity)
                const glowMat = glowDisc.material as THREE.MeshBasicMaterial;
                glowMat.opacity = 0.08 + Math.sin(t * 1.5) * 0.04;
                controls.update();
                renderer.render(scene, camera);
            };
            animate();

            // ── Cleanup ──
            return () => {
                cancelAnimationFrame(frameId);
                window.removeEventListener("resize", handleResize);
                controls.dispose();
                dracoLoader.dispose();
                scene.traverse((obj) => {
                    const mesh = obj as THREE.Mesh;
                    if (mesh.geometry) mesh.geometry.dispose();
                    const mat = mesh.material;
                    if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
                    else if (mat) (mat as THREE.Material).dispose();
                });
                renderer.dispose();
                if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
                controlsRef.current = null;
                outerMeshesRef.current = [];
                accentLightRef.current = null;
                rimLightRef.current = null;
            };
            // Run once on mount; colour changes handled by the separate useEffect above
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        return (
            <div
                ref={mountRef}
                className="w-full h-full cursor-grab active:cursor-grabbing"
                style={{ touchAction: "none" }}
            />
        );
    }
);

ModelViewer.displayName = "ModelViewer";
export default ModelViewer;
