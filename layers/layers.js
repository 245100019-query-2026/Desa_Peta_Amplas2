var wms_layers = [];

var format_9_0 = new ol.format.GeoJSON();
var features_9_0 = format_9_0.readFeatures(json_9_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_9_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_9_0.addFeatures(features_9_0);
var lyr_9_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_9_0, 
                style: style_9_0,
                popuplayertitle: '9',
                interactive: true,
                title: '<img src="styles/legend/9_0.png" /> 9'
            });
var format_8_1 = new ol.format.GeoJSON();
var features_8_1 = format_8_1.readFeatures(json_8_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_8_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_8_1.addFeatures(features_8_1);
var lyr_8_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_8_1, 
                style: style_8_1,
                popuplayertitle: '8',
                interactive: true,
                title: '<img src="styles/legend/8_1.png" /> 8'
            });
var format_7_2 = new ol.format.GeoJSON();
var features_7_2 = format_7_2.readFeatures(json_7_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_7_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_7_2.addFeatures(features_7_2);
var lyr_7_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_7_2, 
                style: style_7_2,
                popuplayertitle: '7',
                interactive: true,
                title: '<img src="styles/legend/7_2.png" /> 7'
            });
var format_6_3 = new ol.format.GeoJSON();
var features_6_3 = format_6_3.readFeatures(json_6_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_6_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_6_3.addFeatures(features_6_3);
var lyr_6_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_6_3, 
                style: style_6_3,
                popuplayertitle: '6',
                interactive: true,
                title: '<img src="styles/legend/6_3.png" /> 6'
            });
var format_5_4 = new ol.format.GeoJSON();
var features_5_4 = format_5_4.readFeatures(json_5_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_5_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5_4.addFeatures(features_5_4);
var lyr_5_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5_4, 
                style: style_5_4,
                popuplayertitle: '5',
                interactive: true,
                title: '<img src="styles/legend/5_4.png" /> 5'
            });
var format_4_5 = new ol.format.GeoJSON();
var features_4_5 = format_4_5.readFeatures(json_4_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_4_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4_5.addFeatures(features_4_5);
var lyr_4_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4_5, 
                style: style_4_5,
                popuplayertitle: '4',
                interactive: true,
                title: '<img src="styles/legend/4_5.png" /> 4'
            });
var format_3_6 = new ol.format.GeoJSON();
var features_3_6 = format_3_6.readFeatures(json_3_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_3_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_3_6.addFeatures(features_3_6);
var lyr_3_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_3_6, 
                style: style_3_6,
                popuplayertitle: '3',
                interactive: true,
                title: '<img src="styles/legend/3_6.png" /> 3'
            });
var format_2_7 = new ol.format.GeoJSON();
var features_2_7 = format_2_7.readFeatures(json_2_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2_7.addFeatures(features_2_7);
var lyr_2_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2_7, 
                style: style_2_7,
                popuplayertitle: '2',
                interactive: true,
                title: '<img src="styles/legend/2_7.png" /> 2'
            });
var format_1_8 = new ol.format.GeoJSON();
var features_1_8 = format_1_8.readFeatures(json_1_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1_8.addFeatures(features_1_8);
var lyr_1_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1_8, 
                style: style_1_8,
                popuplayertitle: '1',
                interactive: true,
                title: '<img src="styles/legend/1_8.png" /> 1'
            });

lyr_9_0.setVisible(true);lyr_8_1.setVisible(true);lyr_7_2.setVisible(true);lyr_6_3.setVisible(true);lyr_5_4.setVisible(true);lyr_4_5.setVisible(true);lyr_3_6.setVisible(true);lyr_2_7.setVisible(true);lyr_1_8.setVisible(true);
var layersList = [lyr_9_0,lyr_8_1,lyr_7_2,lyr_6_3,lyr_5_4,lyr_4_5,lyr_3_6,lyr_2_7,lyr_1_8];
lyr_9_0.set('fieldAliases', {'id': 'id', 'bngnn': 'bngnn', });
lyr_8_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'building': 'building', });
lyr_7_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_6_3.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_5_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_4_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'destination': 'destination', 'highway': 'highway', 'lanes': 'lanes', 'motorcycle': 'motorcycle', 'oneway': 'oneway', 'toll': 'toll', 'bridge': 'bridge', 'layer': 'layer', 'name': 'name', 'ref': 'ref', 'motorcar': 'motorcar', 'surface': 'surface', 'access': 'access', 'maxheight': 'maxheight', });
lyr_3_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'motorcycle': 'motorcycle', 'name': 'name', 'bridge': 'bridge', 'layer': 'layer', 'motorcar': 'motorcar', 'smoothness': 'smoothness', 'maxspeed': 'maxspeed', 'surface': 'surface', });
lyr_2_7.set('fieldAliases', {'id': 'id', 'jln': 'jln', });
lyr_1_8.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_9_0.set('fieldImages', {'id': 'TextEdit', 'bngnn': 'TextEdit', });
lyr_8_1.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'building': 'TextEdit', });
lyr_7_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', });
lyr_6_3.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', });
lyr_5_4.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', });
lyr_4_5.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'destination': 'TextEdit', 'highway': 'TextEdit', 'lanes': 'TextEdit', 'motorcycle': 'TextEdit', 'oneway': 'TextEdit', 'toll': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'motorcar': 'TextEdit', 'surface': 'TextEdit', 'access': 'TextEdit', 'maxheight': 'TextEdit', });
lyr_3_6.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'motorcycle': 'TextEdit', 'name': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'motorcar': 'TextEdit', 'smoothness': 'TextEdit', 'maxspeed': 'TextEdit', 'surface': 'TextEdit', });
lyr_2_7.set('fieldImages', {'id': 'TextEdit', 'jln': 'TextEdit', });
lyr_1_8.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_9_0.set('fieldLabels', {'id': 'no label', 'bngnn': 'no label', });
lyr_8_1.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'building': 'no label', });
lyr_7_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_6_3.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_5_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_4_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'destination': 'no label', 'highway': 'no label', 'lanes': 'no label', 'motorcycle': 'no label', 'oneway': 'no label', 'toll': 'no label', 'bridge': 'no label', 'layer': 'no label', 'name': 'no label', 'ref': 'no label', 'motorcar': 'no label', 'surface': 'no label', 'access': 'no label', 'maxheight': 'no label', });
lyr_3_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'motorcycle': 'no label', 'name': 'no label', 'bridge': 'no label', 'layer': 'no label', 'motorcar': 'no label', 'smoothness': 'no label', 'maxspeed': 'no label', 'surface': 'no label', });
lyr_2_7.set('fieldLabels', {'id': 'no label', 'jln': 'no label', });
lyr_1_8.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_1_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});