Cesium.Ion.defaultAccessToken = "";

const viewer = new Cesium.Viewer("cesiumContainer", {
    terrainProvider: new Cesium.EllipsoidTerrainProvider(),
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

viewer.imageryLayers.addImageryProvider(
    new Cesium.SingleTileImageryProvider({
        url: "world_map.jpg", 
        rectangle: Cesium.Rectangle.fromDegrees(-180, -90, 180, 90)
    })
);

viewer.scene.globe.enableLighting = true;
viewer.scene.fog.enabled = true;
viewer.scene.skyAtmosphere.show = true;

const camCtrl = viewer.scene.screenSpaceCameraController;
camCtrl.minimumZoomDistance = 2;
camCtrl.maximumZoomDistance = 20000000;
camCtrl.inertiaSpin = 0.9;
camCtrl.inertiaTranslate = 0.9;
camCtrl.inertiaZoom = 0.8;
camCtrl.enableTilt = true;
camCtrl.zoomEventTypes = [
    Cesium.CameraEventType.WHEEL,
    Cesium.CameraEventType.PINCH
];

viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(0, 0, 20000000),
    duration: 3,
    easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT
});

function flyToLocation(lon, lat, height = 500) {
    viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(lon, lat, height),
        duration: 3,
        easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT,
        orientation: {
            heading: viewer.camera.heading,
            pitch: Cesium.Math.toRadians(-30),
            roll: 0
        }
    });
}

viewer.canvas.addEventListener("click", (e) => {
    const pickRay = viewer.camera.getPickRay(e.position);
    const pickPos = viewer.scene.globe.pick(pickRay, viewer.scene);
    if (Cesium.defined(pickPos)) {
        const carto = Cesium.Cartographic.fromCartesian(pickPos);
        const lon = Cesium.Math.toDegrees(carto.longitude);
        const lat = Cesium.Math.toDegrees(carto.latitude);
        flyToLocation(lon, lat, 500);
    }
});

window.flyToLocation = flyToLocation;
