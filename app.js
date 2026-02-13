// ==================== CESIUM ION SETUP ====================
Cesium.Ion.defaultAccessToken = "YOUR_CESIUM_ION_TOKEN_HERE"; // Replace with your token

// 1️⃣ Initialize the viewer
const viewer = new Cesium.Viewer("cesiumContainer", {
    terrainProvider: Cesium.createWorldTerrain(),
    animation: false,
    timeline: false,
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    infoBox: false,
    selectionIndicator: false
});

// 2️⃣ Enable realism effects
viewer.scene.globe.enableLighting = true;
viewer.scene.fog.enabled = true;
viewer.scene.skyAtmosphere.show = true;

// 3️⃣ Add global 3D buildings
viewer.scene.primitives.add(Cesium.createOsmBuildings());

// 4️⃣ Configure smooth camera controls
const camCtrl = viewer.scene.screenSpaceCameraController;
camCtrl.minimumZoomDistance = 2;          // Street level
camCtrl.maximumZoomDistance = 20000000;   // Space level
camCtrl.inertiaSpin = 0.9;
camCtrl.inertiaTranslate = 0.9;
camCtrl.inertiaZoom = 0.8;
camCtrl.enableTilt = true;
camCtrl.zoomEventTypes = [
    Cesium.CameraEventType.WHEEL,
    Cesium.CameraEventType.PINCH
];

// 5️⃣ Start the camera from space
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(3.3792, 6.5244, 20000000), // Lagos example
    duration: 3,
    easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT
});

// 6️⃣ Cinematic flyTo function
function flyToLocation(lon, lat, height = 500) {
    viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(lon, lat, height),
        duration: 3,
        easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT,
        orientation: {
            heading: viewer.camera.heading,
            pitch: Cesium.Math.toRadians(-30),  // tilt down like Google Earth
            roll: 0
        }
    });
}

// 7️⃣ Click-to-fly anywhere on terrain
viewer.canvas.addEventListener("click", (e) => {
    const pickRay = viewer.camera.getPickRay(e.position);
    const pickPos = viewer.scene.globe.pick(pickRay, viewer.scene);
    if (Cesium.defined(pickPos)) {
        const carto = Cesium.Cartographic.fromCartesian(pickPos);
        const lon = Cesium.Math.toDegrees(carto.longitude);
        const lat = Cesium.Math.toDegrees(carto.latitude);
        flyToLocation(lon, lat, 500); // ~street level
    }
});

// 8️⃣ Expose flyToLocation globally for console / dev use
window.flyToLocation = flyToLocation;
