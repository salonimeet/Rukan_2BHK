TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfovMax": 120,
  "id": "panorama_7A51423C_7158_B2DC_41C7_1251CD003C97",
  "pitch": 0,
  "class": "Panorama",
  "label": "001",
  "hfovMin": 60,
  "adjacentPanoramas": [
   {
    "class": "AdjacentPanorama",
    "panorama": {
     "hfovMax": 120,
     "id": "panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47",
     "pitch": 0,
     "class": "Panorama",
     "label": "002",
     "hfovMin": 60,
     "adjacentPanoramas": [
      {
       "class": "AdjacentPanorama",
       "panorama": "this.panorama_7A51423C_7158_B2DC_41C7_1251CD003C97",
       "yaw": -172.29,
       "backwardYaw": -2.21,
       "distance": 1
      },
      {
       "class": "AdjacentPanorama",
       "panorama": {
        "hfovMax": 120,
        "id": "panorama_7D2E841E_717E_7105_41C2_B7954001F021",
        "pitch": 0,
        "class": "Panorama",
        "label": "003",
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47",
          "yaw": -175.18,
          "backwardYaw": 1.68,
          "distance": 1
         },
         {
          "class": "AdjacentPanorama",
          "panorama": {
           "hfovMax": 120,
           "id": "panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0",
           "pitch": 0,
           "class": "Panorama",
           "label": "004",
           "hfovMin": 60,
           "adjacentPanoramas": [
            {
             "class": "AdjacentPanorama",
             "panorama": {
              "hfovMax": 120,
              "id": "panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E",
              "pitch": 0,
              "class": "Panorama",
              "label": "005",
              "hfovMin": 60,
              "adjacentPanoramas": [
               {
                "class": "AdjacentPanorama",
                "panorama": {
                 "hfovMax": 120,
                 "id": "panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1",
                 "pitch": 0,
                 "class": "Panorama",
                 "label": "006",
                 "hfovMin": 60,
                 "adjacentPanoramas": [
                  {
                   "class": "AdjacentPanorama",
                   "panorama": "this.panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E",
                   "yaw": -28.59,
                   "backwardYaw": 34.22,
                   "distance": 1
                  },
                  {
                   "class": "AdjacentPanorama",
                   "panorama": {
                    "hfovMax": 120,
                    "id": "panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F",
                    "pitch": 0,
                    "class": "Panorama",
                    "label": "009",
                    "hfovMin": 60,
                    "adjacentPanoramas": [
                     {
                      "class": "AdjacentPanorama",
                      "panorama": "this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1",
                      "yaw": 71.9,
                      "backwardYaw": 51.3,
                      "distance": 1
                     },
                     {
                      "class": "AdjacentPanorama",
                      "panorama": {
                       "hfovMax": 120,
                       "id": "panorama_7B598A44_7158_92A3_41D7_E11924621C01",
                       "pitch": 0,
                       "class": "Panorama",
                       "label": "010",
                       "hfovMin": 60,
                       "adjacentPanoramas": [
                        {
                         "class": "AdjacentPanorama",
                         "panorama": "this.panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F",
                         "yaw": 41.25,
                         "backwardYaw": 30.95,
                         "distance": 1
                        }
                       ],
                       "hfov": 360,
                       "frames": [
                        {
                         "thumbnailUrl": "media/panorama_7B598A44_7158_92A3_41D7_E11924621C01_t.jpg",
                         "class": "SphericPanoramaFrame",
                         "sphere": {
                          "class": "ImageResource",
                          "levels": [
                           {
                            "height": 1500,
                            "class": "ImageResourceLevel",
                            "width": 3000,
                            "url": "media/panorama_7B598A44_7158_92A3_41D7_E11924621C01_hq.jpeg"
                           }
                          ]
                         },
                         "overlays": [
                          {
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "mapColor": "#FF0000",
                             "click": "this.startPanoramaWithCamera(this.panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F, this.camera_7E2AF431_7186_7116_41C0_C4D580001FAF); this.mainPlayList.set('selectedIndex', 8)"
                            }
                           ],
                           "id": "overlay_6374F839_7168_9E83_41D1_29EC04F6D826",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "height": 41,
                                "class": "ImageResourceLevel",
                                "width": 41,
                                "url": "media/panorama_7B598A44_7158_92A3_41D7_E11924621C01_0_HS_0_0_0_map.gif"
                               }
                              ]
                             },
                             "yaw": 41.25,
                             "hfov": 7.49,
                             "pitch": -40.88
                            }
                           ],
                           "useHandCursor": true,
                           "data": {
                            "label": "Image"
                           },
                           "class": "HotspotPanoramaOverlay",
                           "enabledInCardboard": true,
                           "rollOverDisplay": false,
                           "items": [
                            {
                             "yaw": 41.25,
                             "class": "HotspotPanoramaOverlayImage",
                             "hfov": 7.49,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "height": 83,
                                "class": "ImageResourceLevel",
                                "width": 82,
                                "url": "media/panorama_7B598A44_7158_92A3_41D7_E11924621C01_0_HS_0_0.png"
                               }
                              ]
                             },
                             "pitch": -40.88
                            }
                           ]
                          }
                         ]
                        }
                       ],
                       "partial": false,
                       "vfov": 180,
                       "thumbnailUrl": "media/panorama_7B598A44_7158_92A3_41D7_E11924621C01_t.jpg"
                      },
                      "yaw": 30.95,
                      "backwardYaw": 41.25,
                      "distance": 1
                     }
                    ],
                    "hfov": 360,
                    "frames": [
                     {
                      "thumbnailUrl": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_t.jpg",
                      "class": "SphericPanoramaFrame",
                      "sphere": {
                       "class": "ImageResource",
                       "levels": [
                        {
                         "height": 1500,
                         "class": "ImageResourceLevel",
                         "width": 3000,
                         "url": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_hq.jpeg"
                        }
                       ]
                      },
                      "overlays": [
                       {
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "click": "this.startPanoramaWithCamera(this.panorama_7B598A44_7158_92A3_41D7_E11924621C01, this.camera_7F41B396_7186_771B_41D5_CA25E2CE0A79); this.mainPlayList.set('selectedIndex', 9)"
                         }
                        ],
                        "id": "overlay_7C600156_717E_F305_41D1_47FC0C221050",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 41,
                             "class": "ImageResourceLevel",
                             "width": 39,
                             "url": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_0_HS_0_0_0_map.gif"
                            }
                           ]
                          },
                          "yaw": 30.95,
                          "hfov": 8.62,
                          "pitch": -23.54
                         }
                        ],
                        "useHandCursor": true,
                        "data": {
                         "label": "Image"
                        },
                        "class": "HotspotPanoramaOverlay",
                        "enabledInCardboard": true,
                        "rollOverDisplay": false,
                        "items": [
                         {
                          "yaw": 30.95,
                          "class": "HotspotPanoramaOverlayImage",
                          "hfov": 8.62,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 83,
                             "class": "ImageResourceLevel",
                             "width": 78,
                             "url": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_0_HS_0_0.png"
                            }
                           ]
                          },
                          "pitch": -23.54
                         }
                        ]
                       },
                       {
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "click": "this.startPanoramaWithCamera(this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1, this.camera_7F3F4391_7186_7719_41BC_3BFC45B53030); this.mainPlayList.set('selectedIndex', 5)"
                         }
                        ],
                        "id": "overlay_7C601156_717E_F305_41A0_EAFAC8E14DB4",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 42,
                             "class": "ImageResourceLevel",
                             "width": 41,
                             "url": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_0_HS_1_0_0_map.gif"
                            }
                           ]
                          },
                          "yaw": 71.9,
                          "hfov": 8.79,
                          "pitch": -27.44
                         }
                        ],
                        "useHandCursor": true,
                        "data": {
                         "label": "Image"
                        },
                        "class": "HotspotPanoramaOverlay",
                        "enabledInCardboard": true,
                        "rollOverDisplay": false,
                        "items": [
                         {
                          "yaw": 71.9,
                          "class": "HotspotPanoramaOverlayImage",
                          "hfov": 8.79,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 85,
                             "class": "ImageResourceLevel",
                             "width": 82,
                             "url": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_0_HS_1_0.png"
                            }
                           ]
                          },
                          "pitch": -27.44
                         }
                        ]
                       }
                      ]
                     }
                    ],
                    "partial": false,
                    "vfov": 180,
                    "thumbnailUrl": "media/panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_t.jpg"
                   },
                   "yaw": 51.3,
                   "backwardYaw": 71.9,
                   "distance": 1
                  },
                  {
                   "class": "AdjacentPanorama",
                   "panorama": {
                    "hfovMax": 120,
                    "id": "panorama_78AEA57F_7158_915D_41CB_1B809438C2AE",
                    "pitch": 0,
                    "class": "Panorama",
                    "label": "007",
                    "hfovMin": 60,
                    "adjacentPanoramas": [
                     {
                      "class": "AdjacentPanorama",
                      "panorama": {
                       "hfovMax": 120,
                       "id": "panorama_78A90714_7158_92A3_41D7_D2C29B156F5F",
                       "pitch": 0,
                       "class": "Panorama",
                       "label": "008",
                       "hfovMin": 60,
                       "adjacentPanoramas": [
                        {
                         "class": "AdjacentPanorama",
                         "panorama": "this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE",
                         "yaw": 37.73,
                         "backwardYaw": -136.74,
                         "distance": 1
                        }
                       ],
                       "hfov": 360,
                       "frames": [
                        {
                         "thumbnailUrl": "media/panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_t.jpg",
                         "class": "SphericPanoramaFrame",
                         "sphere": {
                          "class": "ImageResource",
                          "levels": [
                           {
                            "height": 1500,
                            "class": "ImageResourceLevel",
                            "width": 3000,
                            "url": "media/panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_hq.jpeg"
                           }
                          ]
                         },
                         "overlays": [
                          {
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "mapColor": "#FF0000",
                             "click": "this.startPanoramaWithCamera(this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE, this.camera_7EECC410_7186_7116_419C_4AB3888C229F); this.mainPlayList.set('selectedIndex', 6)"
                            }
                           ],
                           "id": "overlay_6006ACB8_7157_9786_41DA_7E417B962AC1",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "height": 40,
                                "class": "ImageResourceLevel",
                                "width": 41,
                                "url": "media/panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_0_HS_0_0_0_map.gif"
                               }
                              ]
                             },
                             "yaw": 37.73,
                             "hfov": 8.83,
                             "pitch": -26.93
                            }
                           ],
                           "useHandCursor": true,
                           "data": {
                            "label": "Image"
                           },
                           "class": "HotspotPanoramaOverlay",
                           "enabledInCardboard": true,
                           "rollOverDisplay": false,
                           "items": [
                            {
                             "yaw": 37.73,
                             "class": "HotspotPanoramaOverlayImage",
                             "hfov": 8.83,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "height": 81,
                                "class": "ImageResourceLevel",
                                "width": 82,
                                "url": "media/panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_0_HS_0_0.png"
                               }
                              ]
                             },
                             "pitch": -26.93
                            }
                           ]
                          }
                         ]
                        }
                       ],
                       "partial": false,
                       "vfov": 180,
                       "thumbnailUrl": "media/panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_t.jpg"
                      },
                      "yaw": -136.74,
                      "backwardYaw": 37.73,
                      "distance": 1
                     },
                     {
                      "class": "AdjacentPanorama",
                      "panorama": "this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1",
                      "yaw": 47.53,
                      "backwardYaw": -140.13,
                      "distance": 1
                     },
                     {
                      "class": "AdjacentPanorama",
                      "panorama": {
                       "hfovMax": 120,
                       "id": "panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83",
                       "pitch": 0,
                       "class": "Panorama",
                       "label": "011",
                       "hfovMin": 60,
                       "adjacentPanoramas": [
                        {
                         "class": "AdjacentPanorama",
                         "panorama": "this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE",
                         "yaw": -47.3,
                         "backwardYaw": 133.58,
                         "distance": 1
                        }
                       ],
                       "hfov": 360,
                       "frames": [
                        {
                         "thumbnailUrl": "media/panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_t.jpg",
                         "class": "SphericPanoramaFrame",
                         "sphere": {
                          "class": "ImageResource",
                          "levels": [
                           {
                            "height": 1500,
                            "class": "ImageResourceLevel",
                            "width": 3000,
                            "url": "media/panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_hq.jpeg"
                           }
                          ]
                         },
                         "overlays": [
                          {
                           "areas": [
                            {
                             "class": "HotspotPanoramaOverlayArea",
                             "mapColor": "#FF0000",
                             "click": "this.startPanoramaWithCamera(this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE, this.camera_7E8C63C3_7186_7779_41C6_1A6DDEB30829); this.mainPlayList.set('selectedIndex', 6)"
                            }
                           ],
                           "id": "overlay_634CEF51_7168_9283_41CE_887D43FDCF4E",
                           "maps": [
                            {
                             "class": "HotspotPanoramaOverlayMap",
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "height": 40,
                                "class": "ImageResourceLevel",
                                "width": 40,
                                "url": "media/panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_0_HS_0_0_0_map.gif"
                               }
                              ]
                             },
                             "yaw": -47.3,
                             "hfov": 7.5,
                             "pitch": -38.99
                            }
                           ],
                           "useHandCursor": true,
                           "data": {
                            "label": "Image"
                           },
                           "class": "HotspotPanoramaOverlay",
                           "enabledInCardboard": true,
                           "rollOverDisplay": false,
                           "items": [
                            {
                             "yaw": -47.3,
                             "class": "HotspotPanoramaOverlayImage",
                             "hfov": 7.5,
                             "image": {
                              "class": "ImageResource",
                              "levels": [
                               {
                                "height": 81,
                                "class": "ImageResourceLevel",
                                "width": 80,
                                "url": "media/panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_0_HS_0_0.png"
                               }
                              ]
                             },
                             "pitch": -38.99
                            }
                           ]
                          }
                         ]
                        }
                       ],
                       "partial": false,
                       "vfov": 180,
                       "thumbnailUrl": "media/panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_t.jpg"
                      },
                      "yaw": 133.58,
                      "backwardYaw": -47.3,
                      "distance": 1
                     }
                    ],
                    "hfov": 360,
                    "frames": [
                     {
                      "thumbnailUrl": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_t.jpg",
                      "class": "SphericPanoramaFrame",
                      "sphere": {
                       "class": "ImageResource",
                       "levels": [
                        {
                         "height": 1500,
                         "class": "ImageResourceLevel",
                         "width": 3000,
                         "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_hq.jpeg"
                        }
                       ]
                      },
                      "overlays": [
                       {
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "click": "this.startPanoramaWithCamera(this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1, this.camera_7F5543A1_7186_7739_41D2_69F7D18BD7B7); this.mainPlayList.set('selectedIndex', 5)"
                         }
                        ],
                        "id": "overlay_61E9CADD_7159_73B8_41DB_73311D60A150",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 40,
                             "class": "ImageResourceLevel",
                             "width": 34,
                             "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_0_HS_0_0_0_map.gif"
                            }
                           ]
                          },
                          "yaw": 47.53,
                          "hfov": 7.04,
                          "pitch": -32.96
                         }
                        ],
                        "useHandCursor": true,
                        "data": {
                         "label": "Image"
                        },
                        "class": "HotspotPanoramaOverlay",
                        "enabledInCardboard": true,
                        "rollOverDisplay": false,
                        "items": [
                         {
                          "yaw": 47.53,
                          "class": "HotspotPanoramaOverlayImage",
                          "hfov": 7.04,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 81,
                             "class": "ImageResourceLevel",
                             "width": 69,
                             "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_0_HS_0_0.png"
                            }
                           ]
                          },
                          "pitch": -32.96
                         }
                        ]
                       },
                       {
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "click": "this.startPanoramaWithCamera(this.panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83, this.camera_7F6203A6_7186_773B_41C7_38DBA3DD1529); this.mainPlayList.set('selectedIndex', 10)"
                         }
                        ],
                        "id": "overlay_61E34EE4_7158_F388_41C7_F21AB754B710",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 39,
                             "class": "ImageResourceLevel",
                             "width": 42,
                             "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_0_HS_1_0_0_map.gif"
                            }
                           ]
                          },
                          "yaw": 133.58,
                          "hfov": 7.88,
                          "pitch": -39.12
                         }
                        ],
                        "useHandCursor": true,
                        "data": {
                         "label": "Image"
                        },
                        "class": "HotspotPanoramaOverlay",
                        "enabledInCardboard": true,
                        "rollOverDisplay": false,
                        "items": [
                         {
                          "yaw": 133.58,
                          "class": "HotspotPanoramaOverlayImage",
                          "hfov": 7.88,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 79,
                             "class": "ImageResourceLevel",
                             "width": 84,
                             "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_0_HS_1_0.png"
                            }
                           ]
                          },
                          "pitch": -39.12
                         }
                        ]
                       },
                       {
                        "areas": [
                         {
                          "class": "HotspotPanoramaOverlayArea",
                          "mapColor": "#FF0000",
                          "click": "this.startPanoramaWithCamera(this.panorama_78A90714_7158_92A3_41D7_D2C29B156F5F, this.camera_7F49839B_7186_7709_41D1_A26758DACFC5); this.mainPlayList.set('selectedIndex', 7)"
                         }
                        ],
                        "id": "overlay_605483AD_7157_B19E_41BB_7158126C5456",
                        "maps": [
                         {
                          "class": "HotspotPanoramaOverlayMap",
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 40,
                             "class": "ImageResourceLevel",
                             "width": 36,
                             "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_0_HS_2_0_0_map.gif"
                            }
                           ]
                          },
                          "yaw": -136.74,
                          "hfov": 7.06,
                          "pitch": -35.23
                         }
                        ],
                        "useHandCursor": true,
                        "data": {
                         "label": "Image"
                        },
                        "class": "HotspotPanoramaOverlay",
                        "enabledInCardboard": true,
                        "rollOverDisplay": false,
                        "items": [
                         {
                          "yaw": -136.74,
                          "class": "HotspotPanoramaOverlayImage",
                          "hfov": 7.06,
                          "image": {
                           "class": "ImageResource",
                           "levels": [
                            {
                             "height": 81,
                             "class": "ImageResourceLevel",
                             "width": 72,
                             "url": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_0_HS_2_0.png"
                            }
                           ]
                          },
                          "pitch": -35.23
                         }
                        ]
                       }
                      ]
                     }
                    ],
                    "partial": false,
                    "vfov": 180,
                    "thumbnailUrl": "media/panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_t.jpg"
                   },
                   "yaw": -140.13,
                   "backwardYaw": 47.53,
                   "distance": 1
                  }
                 ],
                 "hfov": 360,
                 "frames": [
                  {
                   "thumbnailUrl": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_t.jpg",
                   "class": "SphericPanoramaFrame",
                   "sphere": {
                    "class": "ImageResource",
                    "levels": [
                     {
                      "height": 1500,
                      "class": "ImageResourceLevel",
                      "width": 3000,
                      "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_hq.jpeg"
                     }
                    ]
                   },
                   "overlays": [
                    {
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "mapColor": "#FF0000",
                       "click": "this.startPanoramaWithCamera(this.panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E, this.camera_7F6803AB_7186_7709_4191_B3AFC3F7FF6A); this.mainPlayList.set('selectedIndex', 4)"
                      }
                     ],
                     "id": "overlay_7C7A57C9_717E_BF0F_41AF_44FB20FD5B84",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 41,
                          "class": "ImageResourceLevel",
                          "width": 45,
                          "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_0_HS_0_0_0_map.gif"
                         }
                        ]
                       },
                       "yaw": -28.59,
                       "hfov": 7.09,
                       "pitch": -49.42
                      }
                     ],
                     "useHandCursor": true,
                     "data": {
                      "label": "Image"
                     },
                     "class": "HotspotPanoramaOverlay",
                     "enabledInCardboard": true,
                     "rollOverDisplay": false,
                     "items": [
                      {
                       "yaw": -28.59,
                       "class": "HotspotPanoramaOverlayImage",
                       "hfov": 7.09,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 83,
                          "class": "ImageResourceLevel",
                          "width": 90,
                          "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_0_HS_0_0.png"
                         }
                        ]
                       },
                       "pitch": -49.42
                      }
                     ]
                    },
                    {
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "mapColor": "#FF0000",
                       "click": "this.startPanoramaWithCamera(this.panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F, this.camera_7F74A3B0_7186_7717_41C7_071A8E9A569B); this.mainPlayList.set('selectedIndex', 8)"
                      }
                     ],
                     "id": "overlay_7C7A67C9_717E_BF02_41D7_6A0C569ACA4C",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 43,
                          "class": "ImageResourceLevel",
                          "width": 45,
                          "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_0_HS_1_0_0_map.gif"
                         }
                        ]
                       },
                       "yaw": 51.3,
                       "hfov": 8.49,
                       "pitch": -38.87
                      }
                     ],
                     "useHandCursor": true,
                     "data": {
                      "label": "Image"
                     },
                     "class": "HotspotPanoramaOverlay",
                     "enabledInCardboard": true,
                     "rollOverDisplay": false,
                     "items": [
                      {
                       "yaw": 51.3,
                       "class": "HotspotPanoramaOverlayImage",
                       "hfov": 8.49,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 87,
                          "class": "ImageResourceLevel",
                          "width": 90,
                          "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_0_HS_1_0.png"
                         }
                        ]
                       },
                       "pitch": -38.87
                      }
                     ]
                    },
                    {
                     "areas": [
                      {
                       "class": "HotspotPanoramaOverlayArea",
                       "mapColor": "#FF0000",
                       "click": "this.startPanoramaWithCamera(this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE, this.camera_7E81C3B5_7186_7719_41C5_CEE93C6B924A); this.mainPlayList.set('selectedIndex', 6)"
                      }
                     ],
                     "id": "overlay_7C7A77CE_717E_BF05_4192_352433E5FB7E",
                     "maps": [
                      {
                       "class": "HotspotPanoramaOverlayMap",
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 37,
                          "class": "ImageResourceLevel",
                          "width": 37,
                          "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_0_HS_2_0_0_map.gif"
                         }
                        ]
                       },
                       "yaw": -140.13,
                       "hfov": 7.26,
                       "pitch": -35.35
                      }
                     ],
                     "useHandCursor": true,
                     "data": {
                      "label": "Image"
                     },
                     "class": "HotspotPanoramaOverlay",
                     "enabledInCardboard": true,
                     "rollOverDisplay": false,
                     "items": [
                      {
                       "yaw": -140.13,
                       "class": "HotspotPanoramaOverlayImage",
                       "hfov": 7.26,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 75,
                          "class": "ImageResourceLevel",
                          "width": 74,
                          "url": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_0_HS_2_0.png"
                         }
                        ]
                       },
                       "pitch": -35.35
                      }
                     ]
                    }
                   ]
                  }
                 ],
                 "partial": false,
                 "vfov": 180,
                 "thumbnailUrl": "media/panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_t.jpg"
                },
                "yaw": 34.22,
                "backwardYaw": -28.59,
                "distance": 1
               },
               {
                "class": "AdjacentPanorama",
                "panorama": "this.panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0",
                "yaw": 69.01,
                "backwardYaw": 31.96,
                "distance": 1
               }
              ],
              "hfov": 360,
              "frames": [
               {
                "thumbnailUrl": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_t.jpg",
                "class": "SphericPanoramaFrame",
                "sphere": {
                 "class": "ImageResource",
                 "levels": [
                  {
                   "height": 1500,
                   "class": "ImageResourceLevel",
                   "width": 3000,
                   "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_hq.jpeg"
                  }
                 ]
                },
                "overlays": [
                 {
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "mapColor": "#FF0000",
                    "click": "this.startPanoramaWithCamera(this.panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0, this.camera_7EA4D3D8_7186_7716_41D3_BACD96F04F09); this.mainPlayList.set('selectedIndex', 3)"
                   }
                  ],
                  "id": "overlay_7C6D47D8_717E_5F0C_41C2_71E8709CC743",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 36,
                       "class": "ImageResourceLevel",
                       "width": 36,
                       "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_0_HS_0_0_0_map.gif"
                      }
                     ]
                    },
                    "yaw": 69.01,
                    "hfov": 7.95,
                    "pitch": -23.17
                   }
                  ],
                  "useHandCursor": true,
                  "data": {
                   "label": "Image"
                  },
                  "class": "HotspotPanoramaOverlay",
                  "enabledInCardboard": true,
                  "rollOverDisplay": false,
                  "items": [
                   {
                    "yaw": 69.01,
                    "class": "HotspotPanoramaOverlayImage",
                    "hfov": 7.95,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 73,
                       "class": "ImageResourceLevel",
                       "width": 72,
                       "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_0_HS_0_0.png"
                      }
                     ]
                    },
                    "pitch": -23.17
                   }
                  ]
                 },
                 {
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "mapColor": "#FF0000",
                    "click": "this.mainPlayList.set('selectedIndex', 2)"
                   }
                  ],
                  "id": "overlay_7C6D37D8_717E_5F0C_41D4_5F7BACDDED2F",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 32,
                       "class": "ImageResourceLevel",
                       "width": 32,
                       "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_0_HS_1_0_0_map.gif"
                      }
                     ]
                    },
                    "yaw": 43.26,
                    "hfov": 7.65,
                    "pitch": -14.12
                   }
                  ],
                  "useHandCursor": true,
                  "data": {
                   "label": "Image"
                  },
                  "class": "HotspotPanoramaOverlay",
                  "enabledInCardboard": true,
                  "rollOverDisplay": false,
                  "items": [
                   {
                    "yaw": 43.26,
                    "class": "HotspotPanoramaOverlayImage",
                    "hfov": 7.65,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 64,
                       "class": "ImageResourceLevel",
                       "width": 65,
                       "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_0_HS_1_0.png"
                      }
                     ]
                    },
                    "pitch": -14.12
                   }
                  ]
                 },
                 {
                  "areas": [
                   {
                    "class": "HotspotPanoramaOverlayArea",
                    "mapColor": "#FF0000",
                    "click": "this.startPanoramaWithCamera(this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1, this.camera_7E9903CE_7186_770A_41D1_CDCBA2FF50B8); this.mainPlayList.set('selectedIndex', 5)"
                   }
                  ],
                  "id": "overlay_7C6D27D9_717E_5F0C_41D9_E4E768C63B1A",
                  "maps": [
                   {
                    "class": "HotspotPanoramaOverlayMap",
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 32,
                       "class": "ImageResourceLevel",
                       "width": 28,
                       "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_0_HS_2_0_0_map.gif"
                      }
                     ]
                    },
                    "yaw": 34.22,
                    "hfov": 6.88,
                    "pitch": 0.95
                   }
                  ],
                  "useHandCursor": true,
                  "data": {
                   "label": "Image"
                  },
                  "class": "HotspotPanoramaOverlay",
                  "enabledInCardboard": true,
                  "rollOverDisplay": false,
                  "items": [
                   {
                    "yaw": 34.22,
                    "class": "HotspotPanoramaOverlayImage",
                    "hfov": 6.88,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 64,
                       "class": "ImageResourceLevel",
                       "width": 57,
                       "url": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_0_HS_2_0.png"
                      }
                     ]
                    },
                    "pitch": 0.95
                   }
                  ]
                 }
                ]
               }
              ],
              "partial": false,
              "vfov": 180,
              "thumbnailUrl": "media/panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_t.jpg"
             },
             "yaw": 31.96,
             "backwardYaw": 69.01,
             "distance": 1
            },
            {
             "class": "AdjacentPanorama",
             "panorama": "this.panorama_7D2E841E_717E_7105_41C2_B7954001F021",
             "yaw": 150.41,
             "backwardYaw": -25.82,
             "distance": 1
            }
           ],
           "hfov": 360,
           "frames": [
            {
             "thumbnailUrl": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_t.jpg",
             "class": "SphericPanoramaFrame",
             "sphere": {
              "class": "ImageResource",
              "levels": [
               {
                "height": 1500,
                "class": "ImageResourceLevel",
                "width": 3000,
                "url": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_hq.jpeg"
               }
              ]
             },
             "overlays": [
              {
               "areas": [
                {
                 "class": "HotspotPanoramaOverlayArea",
                 "mapColor": "#FF0000",
                 "click": "this.startPanoramaWithCamera(this.panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E, this.camera_7F32D386_7186_77FB_41CB_6FFCE8EAF98F); this.mainPlayList.set('selectedIndex', 4)"
                }
               ],
               "id": "overlay_7E4EB585_715F_919D_4170_A0686CF04645",
               "maps": [
                {
                 "class": "HotspotPanoramaOverlayMap",
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 34,
                    "class": "ImageResourceLevel",
                    "width": 37,
                    "url": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_0_HS_0_0_0_map.gif"
                   }
                  ]
                 },
                 "yaw": 31.96,
                 "hfov": 8.24,
                 "pitch": -22.16
                }
               ],
               "useHandCursor": true,
               "data": {
                "label": "Image"
               },
               "class": "HotspotPanoramaOverlay",
               "enabledInCardboard": true,
               "rollOverDisplay": false,
               "items": [
                {
                 "yaw": 31.96,
                 "class": "HotspotPanoramaOverlayImage",
                 "hfov": 8.24,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 68,
                    "class": "ImageResourceLevel",
                    "width": 74,
                    "url": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_0_HS_0_0.png"
                   }
                  ]
                 },
                 "pitch": -22.16
                }
               ]
              },
              {
               "areas": [
                {
                 "class": "HotspotPanoramaOverlayArea",
                 "mapColor": "#FF0000",
                 "click": "this.startPanoramaWithCamera(this.panorama_7D2E841E_717E_7105_41C2_B7954001F021, this.camera_7F34F38C_7186_770F_41D0_3E05E50C8704); this.mainPlayList.set('selectedIndex', 2)"
                }
               ],
               "id": "overlay_7E340223_7159_7290_41C6_4F52EF9019AE",
               "maps": [
                {
                 "class": "HotspotPanoramaOverlayMap",
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 38,
                    "class": "ImageResourceLevel",
                    "width": 38,
                    "url": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_0_HS_1_0_0_map.gif"
                   }
                  ]
                 },
                 "yaw": 150.41,
                 "hfov": 8.15,
                 "pitch": -26.93
                }
               ],
               "useHandCursor": true,
               "data": {
                "label": "Image"
               },
               "class": "HotspotPanoramaOverlay",
               "enabledInCardboard": true,
               "rollOverDisplay": false,
               "items": [
                {
                 "yaw": 150.41,
                 "class": "HotspotPanoramaOverlayImage",
                 "hfov": 8.15,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 77,
                    "class": "ImageResourceLevel",
                    "width": 76,
                    "url": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_0_HS_1_0.png"
                   }
                  ]
                 },
                 "pitch": -26.93
                }
               ]
              }
             ]
            }
           ],
           "partial": false,
           "vfov": 180,
           "thumbnailUrl": "media/panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_t.jpg"
          },
          "yaw": -25.82,
          "backwardYaw": 150.41,
          "distance": 1
         }
        ],
        "hfov": 360,
        "frames": [
         {
          "thumbnailUrl": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_t.jpg",
          "class": "SphericPanoramaFrame",
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 1500,
             "class": "ImageResourceLevel",
             "width": 3000,
             "url": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_hq.jpeg"
            }
           ]
          },
          "overlays": [
           {
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0, this.camera_7E18842C_7186_710E_4186_3A8AB73D24C1); this.mainPlayList.set('selectedIndex', 3)"
             }
            ],
            "id": "overlay_7D2E941E_717E_7105_41C7_995F2FAF96CC",
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 40,
                 "class": "ImageResourceLevel",
                 "width": 43,
                 "url": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "yaw": -25.82,
              "hfov": 9.49,
              "pitch": -24.17
             }
            ],
            "useHandCursor": true,
            "data": {
             "label": "Image"
            },
            "class": "HotspotPanoramaOverlay",
            "enabledInCardboard": true,
            "rollOverDisplay": false,
            "items": [
             {
              "yaw": -25.82,
              "class": "HotspotPanoramaOverlayImage",
              "hfov": 9.49,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 81,
                 "class": "ImageResourceLevel",
                 "width": 86,
                 "url": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_0_HS_0_0.png"
                }
               ]
              },
              "pitch": -24.17
             }
            ]
           },
           {
            "areas": [
             {
              "class": "HotspotPanoramaOverlayArea",
              "mapColor": "#FF0000",
              "click": "this.startPanoramaWithCamera(this.panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47, this.camera_7E0FF424_7186_713E_41D4_2484E199C9E6); this.mainPlayList.set('selectedIndex', 1)"
             }
            ],
            "id": "overlay_7D2D441E_717E_7105_41DB_5E4A41F8D2F9",
            "maps": [
             {
              "class": "HotspotPanoramaOverlayMap",
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 39,
                 "class": "ImageResourceLevel",
                 "width": 40,
                 "url": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_0_HS_1_0_0_map.gif"
                }
               ]
              },
              "yaw": -175.18,
              "hfov": 8.06,
              "pitch": -33.34
             }
            ],
            "useHandCursor": true,
            "data": {
             "label": "Image"
            },
            "class": "HotspotPanoramaOverlay",
            "enabledInCardboard": true,
            "rollOverDisplay": false,
            "items": [
             {
              "yaw": -175.18,
              "class": "HotspotPanoramaOverlayImage",
              "hfov": 8.06,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 79,
                 "class": "ImageResourceLevel",
                 "width": 80,
                 "url": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_0_HS_1_0.png"
                }
               ]
              },
              "pitch": -33.34
             }
            ]
           }
          ]
         }
        ],
        "partial": false,
        "vfov": 180,
        "thumbnailUrl": "media/panorama_7D2E841E_717E_7105_41C2_B7954001F021_t.jpg"
       },
       "yaw": 1.68,
       "backwardYaw": -175.18,
       "distance": 1
      }
     ],
     "hfov": 360,
     "frames": [
      {
       "thumbnailUrl": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_t.jpg",
       "class": "SphericPanoramaFrame",
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "height": 1500,
          "class": "ImageResourceLevel",
          "width": 3000,
          "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_hq.jpeg"
         }
        ]
       },
       "overlays": [
        {
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_7A51423C_7158_B2DC_41C7_1251CD003C97, this.camera_7ED183FC_7186_770E_41D2_249503A0521F); this.mainPlayList.set('selectedIndex', 0)"
          }
         ],
         "id": "overlay_7F408CBE_715B_77E7_41D3_A0DD828F4669",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 40,
              "class": "ImageResourceLevel",
              "width": 43,
              "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_0_HS_0_0_0_map.gif"
             }
            ]
           },
           "yaw": -172.29,
           "hfov": 7.32,
           "pitch": -45.27
          }
         ],
         "useHandCursor": true,
         "data": {
          "label": "Image"
         },
         "class": "HotspotPanoramaOverlay",
         "enabledInCardboard": true,
         "rollOverDisplay": false,
         "items": [
          {
           "yaw": -172.29,
           "class": "HotspotPanoramaOverlayImage",
           "hfov": 7.32,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 81,
              "class": "ImageResourceLevel",
              "width": 86,
              "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_0_HS_0_0.png"
             }
            ]
           },
           "pitch": -45.27
          }
         ]
        },
        {
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.mainPlayList.set('selectedIndex', 11)"
          }
         ],
         "id": "overlay_7F7A8F7D_7158_916B_41D9_0A47D7410BA9",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 40,
              "class": "ImageResourceLevel",
              "width": 39,
              "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_0_HS_1_0_0_map.gif"
             }
            ]
           },
           "yaw": 135.21,
           "hfov": 6.73,
           "pitch": -44.27
          }
         ],
         "useHandCursor": true,
         "data": {
          "label": "Image"
         },
         "class": "HotspotPanoramaOverlay",
         "enabledInCardboard": true,
         "rollOverDisplay": false,
         "items": [
          {
           "yaw": 135.21,
           "class": "HotspotPanoramaOverlayImage",
           "hfov": 6.73,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 81,
              "class": "ImageResourceLevel",
              "width": 78,
              "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_0_HS_1_0.png"
             }
            ]
           },
           "pitch": -44.27
          }
         ]
        },
        {
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_7D2E841E_717E_7105_41C2_B7954001F021, this.camera_7EE31406_7186_70FA_41CF_6D03FA7DD900); this.mainPlayList.set('selectedIndex', 2)"
          }
         ],
         "id": "overlay_7F44C746_7159_F298_41C3_FC7DD15CDD54",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 38,
              "class": "ImageResourceLevel",
              "width": 42,
              "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_0_HS_2_0_0_map.gif"
             }
            ]
           },
           "yaw": 1.68,
           "hfov": 8.71,
           "pitch": -30.95
          }
         ],
         "useHandCursor": true,
         "data": {
          "label": "Image"
         },
         "class": "HotspotPanoramaOverlay",
         "enabledInCardboard": true,
         "rollOverDisplay": false,
         "items": [
          {
           "yaw": 1.68,
           "class": "HotspotPanoramaOverlayImage",
           "hfov": 8.71,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 77,
              "class": "ImageResourceLevel",
              "width": 84,
              "url": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_0_HS_2_0.png"
             }
            ]
           },
           "pitch": -30.95
          }
         ]
        }
       ]
      }
     ],
     "partial": false,
     "vfov": 180,
     "thumbnailUrl": "media/panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_t.jpg"
    },
    "yaw": -2.21,
    "backwardYaw": -172.29,
    "distance": 1
   },
   {
    "class": "AdjacentPanorama",
    "panorama": {
     "hfovMax": 120,
     "id": "panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7",
     "pitch": 0,
     "class": "Panorama",
     "label": "012",
     "hfovMin": 60,
     "adjacentPanoramas": [
      {
       "class": "AdjacentPanorama",
       "panorama": "this.panorama_7A51423C_7158_B2DC_41C7_1251CD003C97",
       "yaw": -93.03,
       "backwardYaw": 42.63,
       "distance": 1
      }
     ],
     "hfov": 360,
     "frames": [
      {
       "thumbnailUrl": "media/panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_t.jpg",
       "class": "SphericPanoramaFrame",
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "height": 1500,
          "class": "ImageResourceLevel",
          "width": 3000,
          "url": "media/panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_hq.jpeg"
         }
        ]
       },
       "overlays": [
        {
         "areas": [
          {
           "class": "HotspotPanoramaOverlayArea",
           "mapColor": "#FF0000",
           "click": "this.startPanoramaWithCamera(this.panorama_7A51423C_7158_B2DC_41C7_1251CD003C97, this.camera_7EFE241A_7186_710A_419D_A341CE729606); this.mainPlayList.set('selectedIndex', 0)"
          }
         ],
         "id": "overlay_632C6796_716B_B180_419C_77F91C6AC343",
         "maps": [
          {
           "class": "HotspotPanoramaOverlayMap",
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 38,
              "class": "ImageResourceLevel",
              "width": 36,
              "url": "media/panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_0_HS_0_0_0_map.gif"
             }
            ]
           },
           "yaw": -93.03,
           "hfov": 6.79,
           "pitch": -38.24
          }
         ],
         "useHandCursor": true,
         "data": {
          "label": "Image"
         },
         "class": "HotspotPanoramaOverlay",
         "enabledInCardboard": true,
         "rollOverDisplay": false,
         "items": [
          {
           "yaw": -93.03,
           "class": "HotspotPanoramaOverlayImage",
           "hfov": 6.79,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 77,
              "class": "ImageResourceLevel",
              "width": 72,
              "url": "media/panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_0_HS_0_0.png"
             }
            ]
           },
           "pitch": -38.24
          }
         ]
        }
       ]
      }
     ],
     "partial": false,
     "vfov": 180,
     "thumbnailUrl": "media/panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_t.jpg"
    },
    "yaw": 42.63,
    "backwardYaw": -93.03,
    "distance": 1
   }
  ],
  "hfov": 360,
  "frames": [
   {
    "thumbnailUrl": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_t.jpg",
    "class": "SphericPanoramaFrame",
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 1500,
       "class": "ImageResourceLevel",
       "width": 3000,
       "url": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_hq.jpeg"
      }
     ]
    },
    "overlays": [
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.startPanoramaWithCamera(this.panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47, this.camera_7EB523E2_7186_773A_41D1_54293426DFEB); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "id": "overlay_7DB867AE_7158_B1E2_41D4_EA03C8856EBE",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 39,
           "class": "ImageResourceLevel",
           "width": 41,
           "url": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "yaw": -2.21,
        "hfov": 7.68,
        "pitch": -39.12
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": -2.21,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.68,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 79,
           "class": "ImageResourceLevel",
           "width": 82,
           "url": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_0_HS_0_0.png"
          }
         ]
        },
        "pitch": -39.12
       }
      ]
     },
     {
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "mapColor": "#FF0000",
        "click": "this.startPanoramaWithCamera(this.panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7, this.camera_7EC0A3F1_7186_7716_41C6_9E51124469D9); this.mainPlayList.set('selectedIndex', 11)"
       }
      ],
      "id": "overlay_7C69CF28_7158_92ED_41CE_B2511D285316",
      "maps": [
       {
        "class": "HotspotPanoramaOverlayMap",
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 42,
           "class": "ImageResourceLevel",
           "width": 42,
           "url": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_0_HS_1_0_0_map.gif"
          }
         ]
        },
        "yaw": 42.63,
        "hfov": 7.72,
        "pitch": -40.5
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": 42.63,
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.72,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 85,
           "class": "ImageResourceLevel",
           "width": 84,
           "url": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_0_HS_1_0.png"
          }
         ]
        },
        "pitch": -40.5
       }
      ]
     }
    ]
   }
  ],
  "partial": false,
  "vfov": 180,
  "thumbnailUrl": "media/panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_t.jpg"
 },
 {
  "displayPlaybackBar": true,
  "id": "MainViewerPanoramaPlayer",
  "viewerArea": "this.MainViewer",
  "class": "PanoramaPlayer",
  "mouseControlMode": "drag_acceleration",
  "preloadEnabled": false,
  "gyroscopeVerticalDraggingEnabled": true,
  "touchControlMode": "drag_rotation"
 },
 {
  "id": "panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47",
 {
  "id": "panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_7D2E841E_717E_7105_41C2_B7954001F021",
 {
  "id": "panorama_7D2E841E_717E_7105_41C2_B7954001F021_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0",
 {
  "id": "panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E",
 {
  "id": "panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1",
 {
  "id": "panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE",
 {
  "id": "panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_78A90714_7158_92A3_41D7_D2C29B156F5F",
 {
  "id": "panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F",
 {
  "id": "panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_7B598A44_7158_92A3_41D7_E11924621C01",
 {
  "id": "panorama_7B598A44_7158_92A3_41D7_E11924621C01_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83",
 {
  "id": "panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7",
 {
  "id": "panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_camera",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_7A51423C_7158_B2DC_41C7_1251CD003C97",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7A51423C_7158_B2DC_41C7_1251CD003C97_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7B1CCD92_7158_B1A7_41C6_F355B30BEC47_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_7D2E841E_717E_7105_41C2_B7954001F021",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7D2E841E_717E_7105_41C2_B7954001F021_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_78A4E0C0_7158_8FA3_41C4_1757A6261BC0_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7C6D57D8_717E_5F0C_41C5_63010607C23E_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7C7A47C9_717E_BF0F_41BF_9C63D4F56DF1_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_78AEA57F_7158_915D_41CB_1B809438C2AE_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_78A90714_7158_92A3_41D7_D2C29B156F5F",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_78A90714_7158_92A3_41D7_D2C29B156F5F_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7C60D156_717E_F305_41C6_88F8EF4FC45F_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_7B598A44_7158_92A3_41D7_E11924621C01",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_7B598A44_7158_92A3_41D7_E11924621C01_camera"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer",
    "camera": "this.panorama_78A2EBD6_7158_91AF_41CD_E60D19FCAB83_camera"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_78A47D70_7158_9162_41D1_B1A431E1C9A7_camera",
    "end": "this.trigger('tourEnded')",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 0)"
   }
  ]
 },
 {
  "id": "camera_7F32D386_7186_77FB_41CB_6FFCE8EAF98F",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -110.99,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F34F38C_7186_770F_41D0_3E05E50C8704",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 154.18,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F3F4391_7186_7719_41BC_3BFC45B53030",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -128.7,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F41B396_7186_771B_41D5_CA25E2CE0A79",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -138.75,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F49839B_7186_7709_41D1_A26758DACFC5",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -142.27,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F5543A1_7186_7739_41D2_69F7D18BD7B7",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 39.87,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F6203A6_7186_773B_41C7_38DBA3DD1529",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 132.7,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F6803AB_7186_7709_4191_B3AFC3F7FF6A",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -145.78,
   "pitch": 0
  }
 },
 {
  "id": "camera_7F74A3B0_7186_7717_41C7_071A8E9A569B",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -108.1,
   "pitch": 0
  }
 },
 {
  "id": "camera_7E81C3B5_7186_7719_41C5_CEE93C6B924A",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -132.47,
   "pitch": 0
  }
 },
 {
  "id": "camera_7E8C63C3_7186_7779_41C6_1A6DDEB30829",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -46.42,
   "pitch": 0
  }
 },
 {
  "id": "camera_7E9903CE_7186_770A_41D1_CDCBA2FF50B8",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 151.41,
   "pitch": 0
  }
 },
 {
  "id": "camera_7EA4D3D8_7186_7716_41D3_BACD96F04F09",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -148.04,
   "pitch": 0
  }
 },
 {
  "id": "camera_7EB523E2_7186_773A_41D1_54293426DFEB",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 7.71,
   "pitch": 0
  }
 },
 {
  "id": "camera_7EC0A3F1_7186_7716_41C6_9E51124469D9",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 86.97,
   "pitch": 0
  }
 },
 {
  "id": "camera_7ED183FC_7186_770E_41D2_249503A0521F",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 177.79,
   "pitch": 0
  }
 },
 {
  "id": "camera_7EE31406_7186_70FA_41CF_6D03FA7DD900",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 4.82,
   "pitch": 0
  }
 },
 {
  "id": "camera_7EECC410_7186_7116_419C_4AB3888C229F",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 43.26,
   "pitch": 0
  }
 },
 {
  "id": "camera_7EFE241A_7186_710A_419D_A341CE729606",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -137.37,
   "pitch": 0
  }
 },
 {
  "id": "camera_7E0FF424_7186_713E_41D4_2484E199C9E6",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -178.32,
   "pitch": 0
  }
 },
 {
  "id": "camera_7E18842C_7186_710E_4186_3A8AB73D24C1",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -29.59,
   "pitch": 0
  }
 },
 {
  "id": "camera_7E2AF431_7186_7116_41C0_C4D580001FAF",
  "initialSequence": {
   "movements": [
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawSpeed": 7.96,
     "yawDelta": 323
    },
    {
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawSpeed": 7.96,
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false,
   "class": "PanoramaCameraSequence"
  },
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -149.05,
   "pitch": 0
  }
 }
], "children": [
 {
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "progressBorderSize": 0,
  "toolTipBorderColor": "#767676",
  "playbackBarHeight": 10,
  "borderRadius": 0,
  "transitionMode": "blending",
  "toolTipTextShadowColor": "#000000",
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "paddingRight": 0,
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarProgressBorderRadius": 0,
  "paddingLeft": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "toolTipPaddingTop": 4,
  "toolTipBorderSize": 1,
  "toolTipShadowBlurRadius": 3,
  "toolTipFontSize": 12,
  "class": "ViewerArea",
  "progressBackgroundOpacity": 1,
  "progressBarBorderSize": 0,
  "playbackBarBorderRadius": 0,
  "shadow": false,
  "toolTipBackgroundColor": "#F6F6F6",
  "toolTipTextShadowOpacity": 0,
  "progressBarBackgroundColorDirection": "vertical",
  "playbackBarHeadShadowBlurRadius": 3,
  "toolTipShadowColor": "#333333",
  "progressLeft": 0,
  "playbackBarHeadShadowColor": "#000000",
  "playbackBarBorderColor": "#FFFFFF",
  "playbackBarHeadShadowOpacity": 0.7,
  "toolTipShadowOpacity": 1,
  "progressBarOpacity": 1,
  "toolTipPaddingBottom": 4,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "minHeight": 50,
  "paddingBottom": 0,
  "playbackBarHeadShadow": true,
  "toolTipPaddingRight": 6,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "progressBarBorderRadius": 0,
  "progressBorderRadius": 0,
  "toolTipShadowVerticalLength": 0,
  "playbackBarProgressBorderSize": 0,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "playbackBarBottom": 5,
  "toolTipDisplayTime": 600,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeadBorderSize": 0,
  "toolTipPaddingLeft": 6,
  "toolTipShadowHorizontalLength": 0,
  "toolTipShadowSpread": 0,
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "transitionDuration": 500,
  "width": "100%",
  "toolTipFontFamily": "Arial",
  "progressBackgroundColorRatios": [
   0
  ],
  "height": "100%",
  "toolTipFontWeight": "normal",
  "playbackBarLeft": 0,
  "paddingTop": 0,
  "playbackBarHeadHeight": 15,
  "toolTipBorderRadius": 3,
  "playbackBarHeadBorderColor": "#000000",
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarRight": 0,
  "progressBarBorderColor": "#000000",
  "playbackBarHeadBorderRadius": 0,
  "progressOpacity": 1,
  "progressBarBackgroundColorRatios": [
   0
  ],
  "playbackBarBackgroundOpacity": 1,
  "minWidth": 100,
  "progressRight": 0,
  "playbackBarHeadOpacity": 1,
  "toolTipFontColor": "#606060",
  "progressHeight": 10,
  "playbackBarBorderSize": 0,
  "id": "MainViewer",
  "progressBottom": 0,
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "playbackBarBackgroundColorDirection": "vertical",
  "progressBackgroundColorDirection": "vertical",
  "toolTipOpacity": 1,
  "playbackBarHeadWidth": 6,
  "playbackBarOpacity": 1,
  "toolTipFontStyle": "normal",
  "progressBorderColor": "#000000",
  "playbackBarProgressOpacity": 1,
  "toolTipTextShadowBlurRadius": 3,
  "borderSize": 0
 }
], 
 "verticalAlign": "top",
 "borderSize": 0,
 "mouseWheelEnabled": true,
 "scrollBarColor": "#000000",
 "contentOpaque": false,
 "vrPolyfillScale": 0.5,
 "height": "100%",
 "paddingLeft": 0,
 "width": "100%",
 "paddingRight": 0,
 "gap": 10,
 "paddingTop": 0,
 "horizontalAlign": "left",
 "mobileMipmappingEnabled": false,
 "layout": "absolute",
 "creationPolicy": "delayed",
 "shadow": false,
 "class": "Player",
 "scrollBarMargin": 2,
 "minWidth": 20,
 "scrollBarWidth": 10,
 "scripts": {
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "registerKey": function(key, value){  window[key] = value; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "unregisterKey": function(key){  delete window[key]; },
  "existsKey": function(key){  return key in window; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "getKey": function(key){  return window[key]; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "autotriggerAtStart": function(player, callback){  var stateChangeFunction = function(event){ if(event.data.state == 'playing'){ callback(); player.unbind('stateChange', stateChangeFunction, this); } }; player.bind('stateChange', stateChangeFunction, this); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else if(player.get('state') == 'playing') { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller){  var audios = window.currentGlobalAudios; if(!audios) return; var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var self = this; var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, self); playList.unbind('change', changePlayListFunction, self); } }; if(endFunction){ var playListItem = playList.get('items')[index]; var playListItemClass = playListItem.get('class'); if(playListItemClass == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "pauseGlobalAudios": function(caller, excludeAudios){  var audios = window.currentGlobalAudios; window.currentGlobalAudiosActionCaller = caller; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(a.get('state') == 'playing' && (excludeAudios == undefined || excludeAudios.indexOf(a) == -1)) a.pause(); } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "resumeGlobalAudios": function(caller, excludeAudios){  if(window.currentGlobalAudiosActionCaller && window.currentGlobalAudiosActionCaller != caller) return; window.currentGlobalAudiosActionCaller = undefined; var audios = window.currentGlobalAudios; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(excludeAudios == undefined || excludeAudios.indexOf(a) == -1) audios[audio].play(); } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); }
 },
 "id": "rootPlayer",
 "minHeight": 20,
 "data": {
  "name": "Player431"
 },
 "paddingBottom": 0,
 "backgroundPreloadEnabled": true,
 "scrollBarOpacity": 0.5,
 "start": "this.mainPlayList.set('selectedIndex', 0)",
 "scrollBarVisible": "rollOver",
 "borderRadius": 0,
 "overflow": "visible"
})