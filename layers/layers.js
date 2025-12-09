var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_ProvincedeLualaba_1 = new ol.format.GeoJSON();
var features_ProvincedeLualaba_1 = format_ProvincedeLualaba_1.readFeatures(json_ProvincedeLualaba_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProvincedeLualaba_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProvincedeLualaba_1.addFeatures(features_ProvincedeLualaba_1);
var lyr_ProvincedeLualaba_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProvincedeLualaba_1, 
                style: style_ProvincedeLualaba_1,
                popuplayertitle: 'Province de Lualaba',
                interactive: true,
    title: 'Province de Lualaba<br />\
    <img src="styles/legend/ProvincedeLualaba_1_0.png" /> Dilolo<br />\
    <img src="styles/legend/ProvincedeLualaba_1_1.png" /> Kaniama<br />\
    <img src="styles/legend/ProvincedeLualaba_1_2.png" /> Kapanga<br />\
    <img src="styles/legend/ProvincedeLualaba_1_3.png" /> Luilu<br />\
    <img src="styles/legend/ProvincedeLualaba_1_4.png" /> Luiza<br />\
    <img src="styles/legend/ProvincedeLualaba_1_5.png" /> Sandoa<br />' });
var format_Secteursdactivitsbb_2 = new ol.format.GeoJSON();
var features_Secteursdactivitsbb_2 = format_Secteursdactivitsbb_2.readFeatures(json_Secteursdactivitsbb_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Secteursdactivitsbb_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Secteursdactivitsbb_2.addFeatures(features_Secteursdactivitsbb_2);
var lyr_Secteursdactivitsbb_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Secteursdactivitsbb_2, 
                style: style_Secteursdactivitsbb_2,
                popuplayertitle: 'Secteurs d\'activités bb',
                interactive: true,
    title: 'Secteurs d\'activités bb<br />\
    <img src="styles/legend/Secteursdactivitsbb_2_0.png" /> Infrastructures<br />\
    <img src="styles/legend/Secteursdactivitsbb_2_1.png" /> Miner<br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_ProvincedeLualaba_1.setVisible(true);lyr_Secteursdactivitsbb_2.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_ProvincedeLualaba_1,lyr_Secteursdactivitsbb_2];
lyr_ProvincedeLualaba_1.set('fieldAliases', {'NOM': 'NOM', 'SURFACE': 'SURFACE', });
lyr_Secteursdactivitsbb_2.set('fieldAliases', {'NOM': 'NOM', 'SURFACE': 'SURFACE', 'Secteurs': 'Secturs d\'activités ', });
lyr_ProvincedeLualaba_1.set('fieldImages', {'NOM': 'TextEdit', 'SURFACE': 'TextEdit', });
lyr_Secteursdactivitsbb_2.set('fieldImages', {'NOM': 'TextEdit', 'SURFACE': 'TextEdit', 'Secteurs': 'ValueMap', });
lyr_ProvincedeLualaba_1.set('fieldLabels', {'NOM': 'inline label - always visible', 'SURFACE': 'inline label - always visible', });
lyr_Secteursdactivitsbb_2.set('fieldLabels', {'NOM': 'inline label - always visible', 'SURFACE': 'inline label - always visible', 'Secteurs': 'inline label - always visible', });
lyr_Secteursdactivitsbb_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});