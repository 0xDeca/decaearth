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

/* Better Atmosphere + Lighting */
viewer.scene.globe.enableLighting = true;
viewer.scene.skyAtmosphere.show = true;
viewer.scene.fog.enabled = true;
viewer.scene.globe.atmosphereBrightnessShift = 0.3;
viewer.scene.globe.atmosphereHueShift = 0.0;
viewer.scene.globe.atmosphereSaturationShift = 0.1;

/* Add world map texture */
viewer.imageryLayers.removeAll();

viewer.imageryLayers.addImageryProvider(
  new Cesium.SingleTileImageryProvider({
    url: "world_map.jpg",
    rectangle: Cesium.Rectangle.fromDegrees(-180, -90, 180, 90)
  })
);

/* Smooth camera feel */
const camCtrl = viewer.scene.screenSpaceCameraController;
camCtrl.inertiaSpin = 0.95;
camCtrl.inertiaTranslate = 0.95;
camCtrl.inertiaZoom = 0.9;
camCtrl.enableTilt = true;
camCtrl.minimumZoomDistance = 200;
camCtrl.maximumZoomDistance = 30000000;

/* Starting cinematic fly-in */
viewer.camera.flyTo({
  destination: Cesium.Cartesian3.fromDegrees(0, 20, 25000000),
  duration: 4,
  easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT
});

/* Click to fly */
viewer.screenSpaceEventHandler.setInputAction(function (click) {
  const pickedPosition = viewer.scene.pickPosition(click.position);

  if (Cesium.defined(pickedPosition)) {
    const carto = Cesium.Cartographic.fromCartesian(pickedPosition);
    const lon = Cesium.Math.toDegrees(carto.longitude);
    const lat = Cesium.Math.toDegrees(carto.latitude);

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(lon, lat, 1000000),
      duration: 2.5,
      easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT,
      orientation: {
        pitch: Cesium.Math.toRadians(-45)
      }
    });
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

/* Reset Button */
function resetView() {
  viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(0, 20, 25000000),
    duration: 3
  });
}

window.resetView = resetView;
