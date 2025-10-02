var overviewerConfig = {
    "CONST": {
        "tileSize": 384,
        "image": {
            "defaultMarker": "signpost.png",
            "signMarker": "signpost_icon.png",
            "bedMarker": "bed.png",
            "spawnMarker": "markers/marker_home.png",
            "spawnMarker2x": "markers/marker_home_2x.png",
            "queryMarker": "markers/marker_location.png",
            "queryMarker2x": "markers/marker_location_2x.png",
            "compass": {
                "0": "compass_upper-left.png",
                "1": "compass_upper-right.png",
                "3": "compass_lower-left.png",
                "2": "compass_lower-right.png"
            }
        },
        "mapDivId": "mcmap",
        "UPPERLEFT": 0,
        "UPPERRIGHT": 1,
        "LOWERLEFT": 3,
        "LOWERRIGHT": 2
    },
    "worlds": [
        "POIT world",
        "ICOLD world"
    ],
    "map": {
        "debug": false,
        "cacheTag": "1759419320",
        "north_direction": "lower-left",
        "controls": {
            "pan": true,
            "zoom": true,
            "spawn": true,
            "compass": true,
            "mapType": true,
            "overlays": true,
            "coordsBox": true
        }
    },
    "tilesets": [
        {
            "name": "\u041c\u0438\u0440 \u041f\u041e\u0418\u0422\u043e\u0432 (\u0423\u043b\u044c\u0442\u0440\u0430-\u0434\u0435\u0442\u0430\u043b\u044c)",
            "zoomLevels": 10,
            "defaultZoom": 1,
            "maxZoom": 10,
            "path": "normalrender",
            "base": "",
            "bgcolor": "#000000",
            "world": "POIT world",
            "last_rendertime": 1663277281,
            "imgextension": "png",
            "isOverlay": false,
            "poititle": "Markers",
            "showlocationmarker": true,
            "center": [
                0,
                77,
                0
            ],
            "lastrenderversion": 2,
            "minZoom": 0,
            "spawn": [
                0,
                77,
                0
            ],
            "north_direction": 0
        },
        {
            "name": "World ICOLD 1 (\u0423\u043b\u044c\u0442\u0440\u0430-\u0434\u0435\u0442\u0430\u043b\u044c)",
            "zoomLevels": 22,
            "defaultZoom": 1,
            "maxZoom": 22,
            "path": "secondrender",
            "base": "",
            "bgcolor": "#000000",
            "world": "ICOLD world",
            "last_rendertime": 1759075693,
            "imgextension": "png",
            "isOverlay": false,
            "poititle": "Markers",
            "showlocationmarker": true,
            "center": [
                192,
                115,
                202
            ],
            "lastrenderversion": 2,
            "minZoom": 0,
            "spawn": [
                192,
                115,
                202
            ],
            "north_direction": 0
        }
    ]
};
