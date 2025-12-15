var wms_layers = [];


        var lyr_satelite_0 = new ol.layer.Tile({
            'title': 'satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_AdministrasiKecamatan_1 = new ol.format.GeoJSON();
var features_AdministrasiKecamatan_1 = format_AdministrasiKecamatan_1.readFeatures(json_AdministrasiKecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AdministrasiKecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdministrasiKecamatan_1.addFeatures(features_AdministrasiKecamatan_1);
var lyr_AdministrasiKecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdministrasiKecamatan_1, 
                style: style_AdministrasiKecamatan_1,
                popuplayertitle: 'Administrasi Kecamatan',
                interactive: true,
    title: 'Administrasi Kecamatan<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_0.png" /> Banyumanik<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_1.png" /> Candisari<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_2.png" /> Gajahmungkur<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_3.png" /> Gayamsari<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_4.png" /> Genuk<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_5.png" /> Gunungpati<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_6.png" /> Mijen<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_7.png" /> Ngaliyan<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_8.png" /> Pedurungan<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_9.png" /> Sayung<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_10.png" /> Semarang Barat<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_11.png" /> Semarang Selatan<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_12.png" /> Semarang Tengah<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_13.png" /> Semarang Timur<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_14.png" /> Semarang Utara<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_15.png" /> Tembalang<br />\
    <img src="styles/legend/AdministrasiKecamatan_1_16.png" /> Tugu<br />' });
var format_Infrastruktur_2 = new ol.format.GeoJSON();
var features_Infrastruktur_2 = format_Infrastruktur_2.readFeatures(json_Infrastruktur_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Infrastruktur_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Infrastruktur_2.addFeatures(features_Infrastruktur_2);
var lyr_Infrastruktur_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Infrastruktur_2, 
                style: style_Infrastruktur_2,
                popuplayertitle: 'Infrastruktur',
                interactive: true,
    title: 'Infrastruktur<br />\
    <img src="styles/legend/Infrastruktur_2_0.png" /> Arena Olah Raga<br />\
    <img src="styles/legend/Infrastruktur_2_1.png" /> Bangunan Industri<br />\
    <img src="styles/legend/Infrastruktur_2_2.png" /> Masjid<br />\
    <img src="styles/legend/Infrastruktur_2_3.png" /> Pendidikan<br />\
    <img src="styles/legend/Infrastruktur_2_4.png" /> Permukiman dan Tempat Kegiatan<br />' });
var format_InfrastrukturSaranaPemerintah_3 = new ol.format.GeoJSON();
var features_InfrastrukturSaranaPemerintah_3 = format_InfrastrukturSaranaPemerintah_3.readFeatures(json_InfrastrukturSaranaPemerintah_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InfrastrukturSaranaPemerintah_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InfrastrukturSaranaPemerintah_3.addFeatures(features_InfrastrukturSaranaPemerintah_3);
var lyr_InfrastrukturSaranaPemerintah_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InfrastrukturSaranaPemerintah_3, 
                style: style_InfrastrukturSaranaPemerintah_3,
                popuplayertitle: 'Infrastruktur Sarana Pemerintah',
                interactive: true,
                title: '<img src="styles/legend/InfrastrukturSaranaPemerintah_3.png" /> Infrastruktur Sarana Pemerintah'
            });

lyr_satelite_0.setVisible(true);lyr_AdministrasiKecamatan_1.setVisible(true);lyr_Infrastruktur_2.setVisible(true);lyr_InfrastrukturSaranaPemerintah_3.setVisible(true);
var layersList = [lyr_satelite_0,lyr_AdministrasiKecamatan_1,lyr_Infrastruktur_2,lyr_InfrastrukturSaranaPemerintah_3];
lyr_AdministrasiKecamatan_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Infrastruktur_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JKK': 'JKK', 'JMLHUNI': 'JMLHUNI', 'JUNIT': 'JUNIT', 'STHUNI': 'STHUNI', 'STSKTN': 'STSKTN', 'JNSPRM': 'JNSPRM', 'BTKPRM': 'BTKPRM', 'THNOBJ': 'THNOBJ', 'LAYER': 'LAYER', 'LAYERa': 'LAYERa', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'FGSPRP': 'FGSPRP', 'KODEBP': 'KODEBP', 'STSPML': 'STSPML', 'JJGPDF': 'JJGPDF', 'JLPDDK': 'JLPDDK', 'JNSPDK': 'JNSPDK', 'FGDPDK': 'FGDPDK', 'JNSORG': 'JNSORG', 'LUAS': 'LUAS', 'KLSBBK': 'KLSBBK', 'KLSTKI': 'KLSTKI', 'KLSPRD': 'KLSPRD', 'KLSBMT': 'KLSBMT', 'KLSLOK': 'KLSLOK', 'KLSPRO': 'KLSPRO', 'KLSKOM': 'KLSKOM', 'KLSMOD': 'KLSMOD', 'KLSJNS': 'KLSJNS', 'ALMIND': 'ALMIND', 'ANCIND': 'ANCIND', 'FOKIND': 'FOKIND', 'KLSKBLI': 'KLSKBLI', 'NIZLOK': 'NIZLOK', 'NOIUKI': 'NOIUKI', 'PNGLOL': 'PNGLOL', 'SKWIND': 'SKWIND', });
lyr_InfrastrukturSaranaPemerintah_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'FGSFNP': 'FGSFNP', });
lyr_AdministrasiKecamatan_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Infrastruktur_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'JKK': 'TextEdit', 'JMLHUNI': 'TextEdit', 'JUNIT': 'TextEdit', 'STHUNI': 'TextEdit', 'STSKTN': 'TextEdit', 'JNSPRM': 'TextEdit', 'BTKPRM': 'TextEdit', 'THNOBJ': 'DateTime', 'LAYER': 'TextEdit', 'LAYERa': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'FGSPRP': 'TextEdit', 'KODEBP': 'TextEdit', 'STSPML': 'TextEdit', 'JJGPDF': 'TextEdit', 'JLPDDK': 'TextEdit', 'JNSPDK': 'TextEdit', 'FGDPDK': 'TextEdit', 'JNSORG': 'TextEdit', 'LUAS': 'TextEdit', 'KLSBBK': 'TextEdit', 'KLSTKI': 'TextEdit', 'KLSPRD': 'TextEdit', 'KLSBMT': 'TextEdit', 'KLSLOK': 'TextEdit', 'KLSPRO': 'TextEdit', 'KLSKOM': 'TextEdit', 'KLSMOD': 'TextEdit', 'KLSJNS': 'TextEdit', 'ALMIND': 'TextEdit', 'ANCIND': 'TextEdit', 'FOKIND': 'TextEdit', 'KLSKBLI': 'TextEdit', 'NIZLOK': 'TextEdit', 'NOIUKI': 'TextEdit', 'PNGLOL': 'TextEdit', 'SKWIND': 'TextEdit', });
lyr_InfrastrukturSaranaPemerintah_3.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'FGSFNP': '', });
lyr_AdministrasiKecamatan_1.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Infrastruktur_2.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'JKK': 'no label', 'JMLHUNI': 'no label', 'JUNIT': 'no label', 'STHUNI': 'no label', 'STSKTN': 'no label', 'JNSPRM': 'no label', 'BTKPRM': 'no label', 'THNOBJ': 'no label', 'LAYER': 'no label', 'LAYERa': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'FGSPRP': 'no label', 'KODEBP': 'no label', 'STSPML': 'no label', 'JJGPDF': 'no label', 'JLPDDK': 'no label', 'JNSPDK': 'no label', 'FGDPDK': 'no label', 'JNSORG': 'no label', 'LUAS': 'no label', 'KLSBBK': 'no label', 'KLSTKI': 'no label', 'KLSPRD': 'no label', 'KLSBMT': 'no label', 'KLSLOK': 'no label', 'KLSPRO': 'no label', 'KLSKOM': 'no label', 'KLSMOD': 'no label', 'KLSJNS': 'no label', 'ALMIND': 'no label', 'ANCIND': 'no label', 'FOKIND': 'no label', 'KLSKBLI': 'no label', 'NIZLOK': 'no label', 'NOIUKI': 'no label', 'PNGLOL': 'no label', 'SKWIND': 'no label', });
lyr_InfrastrukturSaranaPemerintah_3.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'FGSFNP': 'no label', });
lyr_InfrastrukturSaranaPemerintah_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});