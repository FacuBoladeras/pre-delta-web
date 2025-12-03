var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_EsriTopographic_2 = new ol.layer.Tile({
            'title': 'Esri Topographic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_esabiomasspredelta_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'esa-biomass-predelta<br />\
    <img src="styles/legend/esabiomasspredelta_3_0.png" /> <= 16.2000<br />\
    <img src="styles/legend/esabiomasspredelta_3_1.png" /> 16.2000 - 31.4000<br />\
    <img src="styles/legend/esabiomasspredelta_3_2.png" /> 31.4000 - 46.6000<br />\
    <img src="styles/legend/esabiomasspredelta_3_3.png" /> 46.6000 - 61.8000<br />\
    <img src="styles/legend/esabiomasspredelta_3_4.png" /> > 61.8000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/esabiomasspredelta_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-6755362.116700, -3787004.081270, -6746157.871505, -3776642.918421]
        })
    });
var lyr_DW_PREDELTA_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DW_PRE-DELTA<br />\
    <img src="styles/legend/DW_PREDELTA_4_0.png" /> Bosque<br />\
    <img src="styles/legend/DW_PREDELTA_4_1.png" /> Pastizal<br />\
    <img src="styles/legend/DW_PREDELTA_4_2.png" /> Vegetación inundada<br />\
    <img src="styles/legend/DW_PREDELTA_4_3.png" /> Cultivos<br />\
    <img src="styles/legend/DW_PREDELTA_4_4.png" /> Matorrales<br />\
    <img src="styles/legend/DW_PREDELTA_4_5.png" /> Agua<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DW_PREDELTA_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-6755362.184393, -3787002.471496, -6746157.484380, -3776645.579412]
        })
    });
var lyr_CHMrecortadopredelta_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'CHM-recortado-predelta<br />\
    <img src="styles/legend/CHMrecortadopredelta_5_0.png" /> <= 3.8000<br />\
    <img src="styles/legend/CHMrecortadopredelta_5_1.png" /> 3.8000 - 7.1000<br />\
    <img src="styles/legend/CHMrecortadopredelta_5_2.png" /> 7.1000 - 10.4000<br />\
    <img src="styles/legend/CHMrecortadopredelta_5_3.png" /> 10.4000 - 13.7000<br />\
    <img src="styles/legend/CHMrecortadopredelta_5_4.png" /> > 13.7000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/CHMrecortadopredelta_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-6755362.116700, -3787004.081270, -6746157.871505, -3776642.918421]
        })
    });
var format_Pre_delta_6 = new ol.format.GeoJSON();
var features_Pre_delta_6 = format_Pre_delta_6.readFeatures(json_Pre_delta_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pre_delta_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pre_delta_6.addFeatures(features_Pre_delta_6);
var lyr_Pre_delta_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pre_delta_6, 
                style: style_Pre_delta_6,
                popuplayertitle: 'Pre_delta',
                interactive: false,
                title: '<img src="styles/legend/Pre_delta_6.png" /> Pre_delta'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_EsriTopographic_2.setVisible(true);lyr_esabiomasspredelta_3.setVisible(true);lyr_DW_PREDELTA_4.setVisible(true);lyr_CHMrecortadopredelta_5.setVisible(true);lyr_Pre_delta_6.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_GoogleSatellite_1,lyr_EsriTopographic_2,lyr_esabiomasspredelta_3,lyr_DW_PREDELTA_4,lyr_CHMrecortadopredelta_5,lyr_Pre_delta_6];
lyr_Pre_delta_6.set('fieldAliases', {'id': 'id', });
lyr_Pre_delta_6.set('fieldImages', {'id': 'TextEdit', });
lyr_Pre_delta_6.set('fieldLabels', {'id': 'no label', });
lyr_Pre_delta_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});