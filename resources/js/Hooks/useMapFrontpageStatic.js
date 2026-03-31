import { useEffect } from "react";
import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.heat";
import "leaflet-draw/dist/leaflet.draw";
import "leaflet-draw/dist/leaflet.draw.css";

import {
    GOOGLE_HYBRID_MAP,
    GOOGLE_STREET_MAP,
    OPEN_STREET_MAP,
    SATELLITE_MAP,
    CARTO_DARK,
    STAMEN_WATERCOLOR,
    CARTO_VOYAGER,
    CYCLOSM,
    CARTO_LIGHT,
    OPENTOPO,
    ESRI_IMAGERY_CLARITY,
    OSM_HOT
} from "@/Constants/basemap";

const useMapFrontpageStatic = () => {
    useEffect(() => {
        const coorBali = [-8.198517680287658, 115.10051848149178];

        const map = L.map("maps", {
            center: coorBali,
            zoom: 6,
            layers: [OPEN_STREET_MAP]
        });

        /* ========================= BASEMAP ========================= */
        const baseMaps = {
            OpenStreetMap: OPEN_STREET_MAP,
            "Google Street": GOOGLE_STREET_MAP,
            Satellite: SATELLITE_MAP,
            Hybrid: GOOGLE_HYBRID_MAP,
            "Dark Night": CARTO_DARK,
            "water color": STAMEN_WATERCOLOR,
            vintage: CARTO_VOYAGER,
            cyclosm: CYCLOSM,
            "carto light": CARTO_LIGHT,
            opentopo: OPENTOPO,
            esri: ESRI_IMAGERY_CLARITY,
            "osm hot": OSM_HOT
        };

        /* ========================= ICONS ========================= */
        const customIcon = L.icon({
            iconUrl: '/assets/icons/markers/location-pin.png',
            iconSize: [40, 47],
            iconAnchor: [16, 32],
            popupAnchor: [3, -20]
        });

        const greenIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41]
        });

        const hospitalIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/2967/2967350.png',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });

        const schoolIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/167/167707.png',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });

        const mountainIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/619/619010.png',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });


// 🏢 Ikon Gedung untuk Kampus
const campusIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/167/167707.png', // Ikon Gedung Sekolah/Kampus
    iconSize: [40, 40],       // Ukuran 40x40 pixel biar kelihatan jelas
    iconAnchor: [20, 40],     // Titik bawah ikon (setengah lebar, penuh tinggi)
    popupAnchor: [0, -40]     // Posisi balon teks tepat di atas gedung
});

        const airportIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/190/190601.png',
            iconSize: [32, 32],
            iconAnchor: [16, 32]
        });

        const beachIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/869/869869.png',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });

        /* ========================= VECTOR LAYERS ========================= */
        const markerLayer = L.layerGroup();
        L.marker([-8.65, 115.21]).bindPopup("Marker Location").addTo(markerLayer);

        const markerLayerCustom = L.layerGroup();
        L.marker([-8.62, 115.28], { icon: customIcon }).bindPopup("Marker Location Custom").addTo(markerLayerCustom);

        const markerGreen = L.layerGroup();
        L.marker([-8.75, 115.20], { icon: greenIcon }).bindPopup("Marker Hijau").addTo(markerGreen);

        const hospitalLayer = L.layerGroup();
        L.marker([-8.65, 115.22], { icon: hospitalIcon }).bindPopup("Rumah Sakit").addTo(hospitalLayer);

        const schoolLayer = L.layerGroup();
        L.marker([-8.63, 115.24], { icon: schoolIcon }).bindPopup("Sekolah").addTo(schoolLayer);

       const campusLayer = L.layerGroup();

L.marker([-8.1193, 115.0886], { icon: campusIcon }) 
    .bindPopup("Kampus Undiksha - Gedung Utama")
    .addTo(campusLayer);

        const airportLayer = L.layerGroup();
        L.marker([-8.7482, 115.1672], { icon: airportIcon }).bindPopup("Bandara Ngurah Rai").addTo(airportLayer);

        const beachLayer = L.layerGroup();
        L.marker([-8.7177, 115.1682], { icon: beachIcon }).bindPopup("Pantai Kuta").addTo(beachLayer);

        const mountainLayer = L.layerGroup();
        L.marker([-8.33, 115.50], { icon: mountainIcon }).bindPopup("Gunung").addTo(mountainLayer);

        const circleMarkerLayer = L.layerGroup();
        L.circleMarker([-8.6, 115.3], { radius: 8 }).bindPopup("Circle Marker").addTo(circleMarkerLayer);

        const polylineLayer = L.layerGroup();
        L.polyline([[-8.55, 115.25], [-8.50, 115.30], [-8.45, 115.27]]).bindPopup("Polyline Route").addTo(polylineLayer);

        const polygonLayer = L.layerGroup();
        L.polygon([[-8.45, 115.15], [-8.40, 115.20], [-8.42, 115.25]]).bindPopup("Polygon Area").addTo(polygonLayer);

        const rectangleLayer = L.layerGroup();
        L.rectangle([[-8.35, 115.10], [-8.30, 115.20]]).bindPopup("Rectangle Area").addTo(rectangleLayer);

        const circleLayer = L.layerGroup();
        L.circle([-8.25, 115.25], { radius: 5000 }).bindPopup("Circle Radius").addTo(circleLayer);

        const geojsonData = {
            type: "FeatureCollection",
            features: [{
                type: "Feature",
                properties: { name: "GeoJSON Point" },
                geometry: { type: "Point", coordinates: [115.3, -8.3] }
            }]
        };

        const geoJsonLayer = L.geoJSON(geojsonData, {
            onEachFeature: (feature, layer) => {
                layer.bindPopup(feature.properties.name);
            }
        });

        const layerGroup = L.layerGroup([
            L.marker([-8.33, 115.35]).bindPopup("Layer Group Marker 1"),
            L.marker([-8.31, 115.32]).bindPopup("Layer Group Marker 2"),
            L.marker([-8.36, 115.37]).bindPopup("Layer Group Marker 3"),
            L.marker([-8.34, 115.30]).bindPopup("Layer Group Marker 4")
        ]);

        const featureGroup = L.featureGroup([
            L.marker([-8.28, 115.30]).bindPopup("Feature Group Marker 1"),
            L.marker([-8.26, 115.33]).bindPopup("Feature Group Marker 2"),
            L.marker([-8.29, 115.36]).bindPopup("Feature Group Marker 3"),
            L.marker([-8.24, 115.31]).bindPopup("Feature Group Marker 4")
        ]);

        const imageBounds = [[-8.50, 115.00], [-8.20, 115.40]];
        const imageLayer = L.imageOverlay("https://upload.wikimedia.org/wikipedia/commons/3/3c/Shaki_waterfall.jpg", imageBounds).bindPopup("Image Overlay");

        const markerCluster = L.markerClusterGroup();
        [[-8.65, 115.21], [-8.6, 115.3], [-8.55, 115.25]].forEach((p, i) => {
            L.marker(p).bindPopup(`Cluster ${i + 1}`).addTo(markerCluster);
        });

        const heatLayer = L.heatLayer([[-8.65, 115.21, 0.5], [-8.6, 115.3, 0.8], [-8.55, 115.25, 1]], { radius: 50 });

        const drawnItems = new L.FeatureGroup();
        map.addLayer(drawnItems);

        const drawControl = new L.Control.Draw({
            edit: { featureGroup: drawnItems, remove: true },
            draw: {
                polygon: true,
                polyline: true,
                rectangle: true,
                circle: true,
                marker: true,
                circlemarker: true
            }
        });
        map.addControl(drawControl);

        map.on("draw:created", (e) => {
            const layer = e.layer;
            layer.bindPopup("Layer baru dibuat");
            drawnItems.addLayer(layer);
        });

        /* ========================= OVERLAY CONTROL ========================= */
        const overlayMaps = {
            Marker: markerLayer,
            "Marker Hijau": markerGreen,
            "Marker Custom Icon": markerLayerCustom,
            "Rumah Sakit": hospitalLayer,
            Sekolah: schoolLayer,
            Gunung: mountainLayer,
            Kampus: campusLayer,
            Bandara: airportLayer,
            Pantai: beachLayer,
            CircleMarker: circleMarkerLayer,
            Polyline: polylineLayer,
            Polygon: polygonLayer,
            Rectangle: rectangleLayer,
            Circle: circleLayer,
            GeoJSON: geoJsonLayer,
            LayerGroup: layerGroup,
            FeatureGroup: featureGroup,
            ImageOverlay: imageLayer,
            MarkerCluster: markerCluster,
            Heatmap: heatLayer
        };

        L.control.layers(baseMaps, overlayMaps).addTo(map);

        map.on("baselayerchange", function (e) {
            if (e.name === "NASA Night") {
                map.setView([0, 120], 4);
            }
        });

        return () => {
            map.remove();
        };
    }, []);
};

export default useMapFrontpageStatic;