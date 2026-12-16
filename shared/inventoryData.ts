import type { BoatListing } from './types.ts';

export const BRAND_IMAGES = {
  heroBoathouse: '/src/assets/images/hero_muskoka_boathouse_1797219076629.jpg',
  heroVideoPoster: '/src/assets/images/hero_video_poster.webp',
  fourWinnsHd8: '/src/assets/images/inventory/2024-four-winns-hd8.webp',
  mastercraft: '/src/assets/images/inventory/2018-mastercraft-x23.webp',
  masterCraftXt22: '/src/assets/images/inventory/2018-mastercraft-x23.webp',
  skiSanger215s: '/src/assets/images/inventory/2024-ski-sanger-215s.webp',
  scarab215Id: '/src/assets/images/inventory/2023-scarab-215-id.webp',
  hackerCraft: '/src/assets/images/boat_hacker_craft_classic_1797219076555.jpg',
} as const;

export const INITIAL_INVENTORY: BoatListing[] = [
  {
    "id": "bd_2018_mastercraft_x23",
    "stockNumber": "BD-1823",
    "slug": "2018-mastercraft-x23",
    "legacyPaths": [
      "/2017mcx23"
    ],
    "year": 2018,
    "manufacturer": "MasterCraft",
    "model": "X23",
    "title": "2018 MasterCraft X23",
    "boatType": "Wake / Surf",
    "priceCad": 139900,
    "currency": "CAD",
    "status": "Available",
    "featured": true,
    "location": "Lake Joseph, ON",
    "lakeRegion": "Muskoka Lakes",
    "dateAdded": "2026-04-28",
    "summary": "Highly optioned 2018 MasterCraft X23 with 448 hours, GEN 2 Surf System, Premium Audio & Dual-Screen package, ZFT4 tower, CoolFeel upholstery, custom SeaDek flooring, and 2017 MasterCraft tandem-axle trailer.",
    "description": [
      "A highly optioned 2018 MasterCraft X23 built for serious wakesurf and wakeboard performance without sacrificing the comfort and finish expected from MasterCraft's X-Series. This X23 was ordered with an extensive list of factory upgrades, including the GEN 2 Surf System, premium audio and dual-screen touchscreen package, ZFT4 tower, transom lounge seating, CoolFeel upholstery, heater, underwater lighting, hydraulic steering, and custom SeaDek flooring.",
      "The X23's cockpit is designed around long days on the water, with a spacious wraparound seating arrangement, convertible rear centre seat, pickle-fork bow, and dedicated transom loungers overlooking the swim platform. Behind the boat, the GEN 2 Surf System combines approx. 3,000 lbs of factory ballast with electronically controlled surf hardware to produce customizable surf waves on either side.",
      "Accompanied by its 2017 MasterCraft tandem-axle trailer with aluminum tread plate, transom tie-downs, runway lights, and spare tire carrier, plus mooring cover and safety equipment."
    ],
    "highlights": [
      "MasterCraft GEN 2 Surf System (~3,000 lbs factory ballast)",
      "Premium Audio & Dual-Screen Package (12.1\" + 10.1\" touchscreens, Klipsch, dual 11\" subs)",
      "ZFT4 Wake Tower with dual S85 lit speakers, wake/surf racks & rear tower camera",
      "CoolFeel Jet Black upholstery with X-stitch detailing & custom SeaDek flooring",
      "Heater, hydraulic steering, underwater & transom lighting, 110V battery charger",
      "2017 MasterCraft tandem-axle trailer, mooring cover & bimini with surf sleeves included"
    ],
    "features": [
      "MasterCraft GEN 2 Surf System (~3,000 lbs factory ballast)",
      "Premium Audio & Dual-Screen Package (12.1\" + 10.1\" touchscreens, Klipsch, dual 11\" subs)",
      "ZFT4 Wake Tower with dual S85 lit speakers, wake/surf racks & rear tower camera",
      "CoolFeel Jet Black upholstery with X-stitch detailing & custom SeaDek flooring",
      "Heater, hydraulic steering, underwater & transom lighting, 110V battery charger",
      "2017 MasterCraft tandem-axle trailer, mooring cover & bimini with surf sleeves included"
    ],
    "inclusionNote": "2017 MasterCraft tandem-axle trailer, mooring cover & bimini with surf sleeves included",
    "ownershipHistory": "448 original hours on Lake Joseph, Ontario. Includes 2017 MasterCraft tandem-axle trailer, mooring cover, swim-platform canvas, bimini with surf sleeves, and safety equipment. Available for private viewing through Bentley Dockside Boat Sales in Muskoka.",
    "specs": {
      "lengthOverall": "22.8 ft",
      "lengthFeet": 23,
      "beam": "8.5 ft",
      "dryWeight": "Approx. 5,500 lbs",
      "draft": "Approx. 28\"",
      "fuelCapacity": "57 US Gallons",
      "seatingCapacity": "16 Passengers",
      "seats": 16,
      "hullMaterial": "Fiberglass / Composite",
      "hullColour": "See Gallery",
      "propulsion": "Marine Inboard / Outboard",
      "engineMake": "Ilmor",
      "engineModel": "Ilmor V-Drive Inboard",
      "horsepower": "Ilmor V-Drive Inboard",
      "engineHours": 448,
      "engineHoursDisplay": "448 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "2017 MasterCraft Tandem-Axle Trailer Included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Capacities",
        "rows": [
          {
            "label": "Length Overall",
            "value": "22' 9\""
          },
          {
            "label": "Beam",
            "value": "8' 6\" (102\")"
          },
          {
            "label": "Draft",
            "value": "Approx. 28\""
          },
          {
            "label": "Dry Weight",
            "value": "Approx. 5,500 lbs"
          },
          {
            "label": "Fuel Capacity",
            "value": "57 US Gallons"
          },
          {
            "label": "Passenger Capacity",
            "value": "Up to 15–16"
          },
          {
            "label": "Ballast Capacity",
            "value": "Approx. 3,000 lbs (GEN 2)"
          }
        ]
      },
      {
        "title": "Propulsion & Surf Systems",
        "rows": [
          {
            "label": "Engine",
            "value": "Ilmor V-Drive Inboard"
          },
          {
            "label": "Engine Hours",
            "value": "448 Hours"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Surf System",
            "value": "MasterCraft GEN 2 Surf System"
          },
          {
            "label": "Steering",
            "value": "Hydraulic Steering"
          },
          {
            "label": "Displays",
            "value": "12.1\" Centre + 10.1\" Dash Dual Touchscreens"
          }
        ]
      },
      {
        "title": "Tower, Audio & Inclusions",
        "rows": [
          {
            "label": "Tower & Racks",
            "value": "ZFT4 Tower w/ Dual S85 Lit Speakers & Wake/Surf Racks"
          },
          {
            "label": "Audio",
            "value": "Premium Klipsch System w/ Amplifiers & Dual 11\" Subwoofers"
          },
          {
            "label": "Upholstery & Flooring",
            "value": "CoolFeel Jet Black X-Stitch + Custom SeaDek"
          },
          {
            "label": "Lighting & Comfort",
            "value": "Heater, Underwater/Transom/Docking Lights, MasterView VR100"
          },
          {
            "label": "Trailer",
            "value": "2017 MasterCraft Tandem-Axle Trailer Included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2018-mastercraft-x23.webp",
        "alt": "2018 MasterCraft X23 — Lake Joseph, ON",
        "caption": "2018 MasterCraft X23 — Lake Joseph, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6f9df266-0caf-4bd6-ae53-4e18111b4897/B34A8438-2A47-4E06-B337-90B4CDB179BE.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 2 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 2 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/01f80595-df70-4d4a-9487-bb3016fc9729/07C65171-F6E9-4648-86BA-1D092A03FE35.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 3 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 3 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/bb13f2e6-a78f-4060-8c09-aa35b36887f4/4A59B7ED-A867-4649-A68C-2CD068136A88.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 4 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 4 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7177da17-04dc-4703-81f8-ce3f2732a7c6/7E4A0AE0-D26E-4B8B-BE95-5133C2AC6C12.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 5 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 5 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d5a8dbb0-fd1e-4959-9e02-8cf5aee529a5/174AFE04-AE9B-4709-AF6A-5A1724D56967.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 6 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 6 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/13790967-3363-44c2-ab90-edbb8434ac87/4B889631-87F4-4FBB-9E36-28C5C45403BD.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 7 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 7 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9c952f25-c44b-43ed-b7f9-f0f06be53746/12B70982-CB30-4289-9D0C-75306EEA1F9E.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 8 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 8 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6be61e75-6097-4c10-be4e-92ddfaf4df6b/84180ABB-12A9-468D-8A1D-C760E29817B0.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 9 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 9 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/c0688310-fb7a-4811-9920-c335d8cf4d22/061BE52A-3412-4172-8D43-85053570E403.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 10 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 10 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/08f7d06c-16c5-4323-b1e3-7d803f5398df/2F89D266-7144-4CFB-8771-963CE12CD877.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 11 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 11 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/884eedf1-b37a-468a-8bc4-625a346ca831/4CCB8FAB-4CD9-437B-BF8B-88D51A72ACE0.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 12 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 12 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/5bf5bc2c-0944-485a-a8f0-1e5d3947be61/BFEA70C3-2E3A-40CE-858B-4B752A90416D.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 13 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 13 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b79a9d34-595f-4444-9400-c61c846129e5/4997B23E-169A-46A6-8A48-2D3EB33A1F0F.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 14 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 14 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/74d65a27-8258-44eb-8364-642206006f4b/E0E67DA9-2630-479C-8028-FBB16CCC5D8C.png",
        "alt": "2018 MasterCraft X23 – Gallery Photograph 15 (Lake Joseph, ON)",
        "caption": "2018 MasterCraft X23 – Gallery Photograph 15 (Lake Joseph, ON)"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/gqa7PufG1",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/eapdhUEOv8E",
    "videoTour": {
      "title": "2018 MasterCraft X23 — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2018 MasterCraft X23 represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2018-mastercraft-x23.webp",
      "embedUrl": "https://www.youtube.com/embed/eapdhUEOv8E"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2000_cigarette_38_top_gun",
    "stockNumber": "BD-0038",
    "slug": "2000-cigarette-38-top-gun",
    "legacyPaths": [
      "/2000cigarettetopgun",
      "/2000cigarettetopgun-2"
    ],
    "year": 2000,
    "manufacturer": "Cigarette",
    "model": "38 Top Gun",
    "title": "2000 Cigarette 38 Top Gun",
    "boatType": "Performance",
    "priceCad": 169900,
    "currency": "CAD",
    "status": "Available",
    "featured": true,
    "location": "Lake Simcoe, ON",
    "lakeRegion": "Lake Simcoe",
    "dateAdded": "2026-04-27",
    "summary": "Iconic 38-foot Cigarette Top Gun offshore powerboat powered by twin Mercury Racing 500s with deep-V 22° hull, performance bolster cockpit, forward cuddy cabin, and included trailer.",
    "description": [
      "Few names in performance boating carry the reputation and heritage of Cigarette Racing. The 2000 Cigarette 38 Top Gun represents an era when offshore powerboats were built with an uncompromising focus on speed, handling, craftsmanship, and unmistakable styling.",
      "At 38 feet long with an aggressive 22-degree deep-V hull, narrow 8-foot beam, and race-inspired fiberglass construction, the Top Gun delivers responsive offshore handling and unmistakable presence on the water. Powered by twin Mercury Racing 500s with performance stainless steel propellers.",
      "The performance cockpit features supportive bolster seating and a driver-focused helm with excellent visibility, while a forward cuddy cabin below deck provides a comfortable retreat from the elements. Trailer, mooring covers, and safety equipment included; boat lift available at additional cost."
    ],
    "highlights": [
      "Twin Mercury Racing 500 Sterndrive Powerplants",
      "Classic 38-foot Cigarette Racing 22° Deep-V Performance Hull",
      "Performance Cockpit with Bolster Seating & Driver-Focused Helm",
      "Forward Cuddy Cabin for Weekend Comfort",
      "Performance Stainless Steel Propellers",
      "Trailer, Mooring Covers & Safety Equipment Included (Boat Lift Optional)"
    ],
    "features": [
      "Twin Mercury Racing 500 Sterndrive Powerplants",
      "Classic 38-foot Cigarette Racing 22° Deep-V Performance Hull",
      "Performance Cockpit with Bolster Seating & Driver-Focused Helm",
      "Forward Cuddy Cabin for Weekend Comfort",
      "Performance Stainless Steel Propellers",
      "Trailer, Mooring Covers & Safety Equipment Included (Boat Lift Optional)"
    ],
    "inclusionNote": "Matched trailer included. Mooring covers & inspection details available on request.",
    "ownershipHistory": "Private sale brokered by Bentley Dockside Boat Sales on Lake Simcoe, Ontario. Includes trailer, mooring covers, and safety equipment. Optional boat lift available separately.",
    "specs": {
      "lengthOverall": "38.0 ft",
      "lengthFeet": 38,
      "beam": "8.0 ft",
      "dryWeight": "Approx. 9,900 lbs (4,490 kg)",
      "draft": "Confirm with Broker",
      "fuelCapacity": "Approx. 200–240 US Gal (757–908 L)",
      "seatingCapacity": "7 Passengers",
      "seats": 7,
      "hullMaterial": "Fiberglass (Deep-V 22°)",
      "hullColour": "See Gallery",
      "propulsion": "Twin Sterndrives (Inboard/Outboard)",
      "engineMake": "Twin",
      "engineModel": "Twin Mercury Racing 500s",
      "horsepower": "Twin Mercury Racing 500s",
      "engineHours": 0,
      "engineHoursDisplay": "Upon Request",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Matched trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall",
            "value": "38 ft (11.58 m)"
          },
          {
            "label": "Beam",
            "value": "8 ft (2.44 m)"
          },
          {
            "label": "Dry Weight",
            "value": "Approx. 9,900 lbs (4,490 kg)"
          },
          {
            "label": "Deadrise",
            "value": "Approx. 22° Deep-V"
          },
          {
            "label": "Fuel Capacity",
            "value": "Approx. 200–240 US Gal (757–908 L)"
          },
          {
            "label": "Country of Manufacture",
            "value": "United States"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engines",
            "value": "Twin Mercury Racing 500s"
          },
          {
            "label": "Drive Type",
            "value": "Twin Sterndrives (Inboard/Outboard)"
          },
          {
            "label": "Propellers",
            "value": "Performance Stainless Steel"
          },
          {
            "label": "Accommodations",
            "value": "Forward Cuddy Cabin · Performance Bolster Cockpit (Seats 7)"
          },
          {
            "label": "Inclusions",
            "value": "Trailer, Mooring Covers & Safety Gear (Boat Lift Optional)"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2000-cigarette-38-top-gun.webp",
        "alt": "2000 Cigarette 38 Top Gun — Lake Simcoe, ON",
        "caption": "2000 Cigarette 38 Top Gun — Lake Simcoe, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d36ea87e-af31-4649-ab82-b59d1f628096/DA1CB2E6-7762-4FC6-A759-BDB009D043CE.jpg",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 2 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 2 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/ec9ce2d3-0abf-479d-9e92-10e7bba29033/AAE10B4D-8EB1-45FB-87F9-D5C00FAF24E8.PNG",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 3 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 3 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/217baeb8-1e06-428b-8ed8-a35cd48de26e/C544FC92-F68E-471A-A3B5-21E88FFB50A3.jpg",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 4 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 4 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7033a17e-3aa3-41bc-bdae-e90c7ae483ab/17FEF9E5-6CED-43ED-9F58-DAC80192366B.jpg",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 5 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 5 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0c4be2e4-1292-4cad-9c49-50f5d9a9e1c2/F48AFD8C-B660-4E01-AF17-5AAE1F44B88F.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 6 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 6 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/73a38396-6133-4c99-bfc4-d5ab58fdaff0/5E4C7538-27B8-468B-901A-92C45193EE22.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 7 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 7 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7d8ae8d0-531f-425f-ba72-416a463689b7/EF75B24B-6F7D-430B-AC6B-BC367773F42F.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 8 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 8 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a6cbf2ed-0567-4258-a94a-2601adbf86fc/BA02591C-1346-4FA6-AB41-BA39D3052532.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 9 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 9 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/f739174d-7c2b-463e-bb6a-e288386b5b18/B6B00D81-6FEC-44C0-B882-6EE3A4F116BF.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 10 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 10 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/779f0738-691c-49a3-a28b-ddb7d4de2bc1/20F5CF4F-FFF2-4B45-BF8C-974D6CA2BFCE.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 11 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 11 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a6e366ff-ee36-4d97-9964-5cab5cbc9389/73757ADF-F78C-4CBB-B49E-648D6D7D99BA.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 12 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 12 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0290fdc2-3340-45ab-add1-89aaa7ee0c26/7072595E-E13E-4378-8D63-8B9EFB50D325.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 13 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 13 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b41ec2b7-b777-4994-9942-e409bacd94ba/6789F9A0-85C0-4061-8BA5-1896163D9D2D.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 14 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 14 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/5da04066-1e9e-409a-a9be-72146ebd52b7/89C8C87F-11FE-4683-9E22-978B93B23DC6.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 15 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 15 (Lake Simcoe, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b12a0dd5-667f-4536-ab96-50bfc42c1a42/A7955C1B-02DF-4372-AC16-F4EEAC1AC15E.png",
        "alt": "2000 Cigarette 38 Top Gun – Gallery Photograph 16 (Lake Simcoe, ON)",
        "caption": "2000 Cigarette 38 Top Gun – Gallery Photograph 16 (Lake Simcoe, ON)"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/dPozf8z1M",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/oGbli-1y1eQ",
    "videoTour": {
      "title": "2000 Cigarette 38 Top Gun — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2000 Cigarette 38 Top Gun represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2000-cigarette-38-top-gun.webp",
      "embedUrl": "https://www.youtube.com/embed/oGbli-1y1eQ"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2024_four_winns_hd8",
    "stockNumber": "BD-2408",
    "slug": "2024-four-winns-hd8",
    "legacyPaths": [
      "/2024-four-winns-hd8"
    ],
    "year": 2024,
    "manufacturer": "Four Winns",
    "model": "HD8",
    "title": "2024 Four Winns HD8",
    "boatType": "Bowrider",
    "priceCad": 159900,
    "currency": "CAD",
    "status": "Available",
    "featured": true,
    "location": "Lake Ontario, ON",
    "lakeRegion": "Lake Ontario / GTA",
    "dateAdded": "2026-04-26",
    "summary": "Stunning 2024 Four Winns HD8 with just 72 hours on a MerCruiser 6.2L V8 (350 HP) Bravo III DTS dual-prop sterndrive, Cognac interior, white watersports tower, and custom tandem-axle trailer.",
    "description": [
      "Experience luxury, performance, and versatility with this stunning 2024 Four Winns HD8. Powered by a MerCruiser 6.2L V8 producing 350 horsepower, paired with a Bravo III DTS dual-prop sterndrive, this vessel has just 72 freshwater hours.",
      "Featuring a striking White and Jet Black exterior complemented by a premium Cognac interior with black accents, this HD8 offers sophisticated styling, expansive bow seating, a generous cockpit layout, and a large swim platform ideal for cruising and entertaining.",
      "Complete with a white watersports tower, black Bimini top, and custom tandem-axle trailer, this Four Winns delivers an exceptional combination of luxury and functionality."
    ],
    "highlights": [
      "Only 72 freshwater hours on MerCruiser 6.2L V8 (350 HP)",
      "Bravo III dual-prop sterndrive with Digital Throttle & Shift (DTS)",
      "White & Jet Black hull with premium Cognac cockpit upholstery",
      "White watersports arch tower with black Bimini top",
      "Expansive bow lounge and deep swim platform for effortless water access",
      "Custom matched tandem-axle trailer included"
    ],
    "features": [
      "Only 72 freshwater hours on MerCruiser 6.2L V8 (350 HP)",
      "Bravo III dual-prop sterndrive with Digital Throttle & Shift (DTS)",
      "White & Jet Black hull with premium Cognac cockpit upholstery",
      "White watersports arch tower with black Bimini top",
      "Expansive bow lounge and deep swim platform for effortless water access",
      "Custom matched tandem-axle trailer included"
    ],
    "inclusionNote": "Custom tandem-axle trailer, white watersports tower, and Bimini top included.",
    "ownershipHistory": "Freshwater-operated late-model 2024 vessel with low original hours (72 hrs), professionally maintained and ready for immediate Ontario boating.",
    "specs": {
      "lengthOverall": "28' 6\"",
      "lengthFeet": 28,
      "beam": "8' 6\"",
      "dryWeight": "5,350 lbs",
      "draft": "35 in (drive down)",
      "fuelCapacity": "265 L (70 US gal)",
      "seatingCapacity": "12 Passengers",
      "seats": 12,
      "hullMaterial": "Fibreglass",
      "hullColour": "White & Jet Black / Cognac Interior",
      "propulsion": "Bravo III Dual-Prop Sterndrive (DTS)",
      "engineMake": "MerCruiser",
      "engineModel": "6.2L V8 DTS",
      "horsepower": "350 HP",
      "engineHours": 72,
      "engineHoursDisplay": "72 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Custom matched tandem-axle trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "28' 6\""
          },
          {
            "label": "Beam",
            "value": "8' 6\""
          },
          {
            "label": "Dry Weight",
            "value": "5,350 lbs"
          },
          {
            "label": "Draft",
            "value": "35 in (drive down)"
          },
          {
            "label": "Seating Capacity",
            "value": "12 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass"
          },
          {
            "label": "Finish / Colour",
            "value": "White & Jet Black / Cognac Interior"
          },
          {
            "label": "Location",
            "value": "Lake Ontario, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "MerCruiser 6.2L V8 DTS"
          },
          {
            "label": "Horsepower",
            "value": "350 HP"
          },
          {
            "label": "Propulsion",
            "value": "Bravo III Dual-Prop Sterndrive (DTS)"
          },
          {
            "label": "Engine Hours",
            "value": "72 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "265 L (70 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Custom matched tandem-axle trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2024-four-winns-hd8.webp",
        "alt": "2024 Four Winns HD8 — Lake Ontario, ON",
        "caption": "2024 Four Winns HD8 — Lake Ontario, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b24bdb7f-cac0-484c-b61a-93024311b11e/IMG_8261.JPG?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 4",
        "caption": "2024 Four Winns HD8 — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/555b1c93-5f22-441f-aa09-93f257e070d6/0e1a1425.jpg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 5",
        "caption": "2024 Four Winns HD8 — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/f8105ba8-374a-46b1-8ce1-a7a1a8de4353/17856E29-4319-48C6-B834-987D858CB406-1582-000000B4F28DDF8F.jpg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 6",
        "caption": "2024 Four Winns HD8 — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9ce8ce91-eae8-46bd-bd63-cc04057bcf15/0e1a1408.jpg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 7",
        "caption": "2024 Four Winns HD8 — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/652aa9e5-e8e1-423d-a434-ef0ec0e4c0d2/IMG_8264.JPG?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 8",
        "caption": "2024 Four Winns HD8 — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/24cf4826-3a94-4a93-9777-fdaced8d1a49/images+%2813%29.jpeg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 9",
        "caption": "2024 Four Winns HD8 — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0b2bacbe-3070-4f3e-aed2-fbc7db8af641/0e1a1418.jpg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 10",
        "caption": "2024 Four Winns HD8 — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/16e6bcaf-f93b-4850-afda-6ba7fd8cf355/IMG_8265.JPG?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 11",
        "caption": "2024 Four Winns HD8 — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/f87580c7-99a4-476b-87f3-d97d586bf800/0e1a1422.jpg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 12",
        "caption": "2024 Four Winns HD8 — Detail View 12"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6db857cc-27f7-4150-9896-8ab72c0e62ef/images+%2814%29.jpeg?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 13",
        "caption": "2024 Four Winns HD8 — Detail View 13"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d47cbbf7-0ef4-41e0-be57-76e8a09c83e8/IMG_8263.JPG?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 14",
        "caption": "2024 Four Winns HD8 — Detail View 14"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/c633cc5d-83e8-4f97-b538-1baaff4f8942/IMG_8266.JPG?format=1500w",
        "alt": "2024 Four Winns HD8 — Photo 15",
        "caption": "2024 Four Winns HD8 — Detail View 15"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2023_scarab_215_id",
    "stockNumber": "BD-2315",
    "slug": "2023-scarab-215-id",
    "legacyPaths": [
      "/2023-scarab-215-id"
    ],
    "year": 2023,
    "manufacturer": "Scarab",
    "model": "215 ID",
    "title": "2023 Scarab 215 ID",
    "boatType": "Jet Boat",
    "priceCad": 122995,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Kashagawigamog Lake, ON",
    "lakeRegion": "Haliburton Highlands",
    "dateAdded": "2026-04-25",
    "summary": "Brand new, non-current 2023 Scarab 215 ID jet boat with zero hours, twin Rotax 300 engines (600 HP total), Premium Sound Package, Digital Speed Control, wakeboard tower, and matched trailer.",
    "description": [
      "Brand new, non-current 2023 Scarab 215 ID jet boat with zero hours, powered by twin Rotax 300 engines delivering 600 HP combined. Finished in Black and Phantom Gray with graphics and an Impulse Eclipse Cool Touch interior.",
      "Loaded with factory options including the Premium Sound Package, Digital Speed Control Package, extended swim platform, wakeboard tower with Bimini, bow fill-in cushions, walk-thru door, cockpit table with mount, and bow and cockpit covers.",
      "With a shallow 15-inch draft for exploring close to shore and agile jet-drive handling, this 215 ID is priced to sell and ready for immediate delivery from Haliburton, Ontario."
    ],
    "highlights": [
      "Brand new, non-current model with 0 original hours",
      "Twin Rotax 300 ACE engines producing 600 HP combined",
      "Premium Sound Package & Digital Speed Control Package",
      "Wakeboard tower with Bimini top & extended swim platform",
      "Shallow 15-inch draft for confident shoreline cruising",
      "Scarab custom-matched trailer with brakes included"
    ],
    "features": [
      "Brand new, non-current model with 0 original hours",
      "Twin Rotax 300 ACE engines producing 600 HP combined",
      "Premium Sound Package & Digital Speed Control Package",
      "Wakeboard tower with Bimini top & extended swim platform",
      "Shallow 15-inch draft for confident shoreline cruising",
      "Scarab custom-matched trailer with brakes included"
    ],
    "inclusionNote": "Scarab custom-matched trailer with brakes, bow & cockpit covers included.",
    "ownershipHistory": "Brand-new, non-current dealer-kept unit with zero hours and full factory specification.",
    "specs": {
      "lengthOverall": "21' 0\"",
      "lengthFeet": 21,
      "beam": "8' 4\"",
      "dryWeight": "3,100 lbs",
      "draft": "15 in",
      "fuelCapacity": "155 L (41 US gal)",
      "seatingCapacity": "10 Passengers",
      "seats": 10,
      "hullMaterial": "Fibreglass (21° Deadrise)",
      "hullColour": "Black & Phantom Gray / Eclipse Cool Touch",
      "propulsion": "Twin Jet Drive",
      "engineMake": "Rotax",
      "engineModel": "Twin 300 ACE Supercharged",
      "horsepower": "600 HP Combined",
      "engineHours": 0,
      "engineHoursDisplay": "New · 0 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Scarab custom-matched trailer with brakes included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "21' 0\""
          },
          {
            "label": "Beam",
            "value": "8' 4\""
          },
          {
            "label": "Dry Weight",
            "value": "3,100 lbs"
          },
          {
            "label": "Draft",
            "value": "15 in"
          },
          {
            "label": "Seating Capacity",
            "value": "10 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass (21° Deadrise)"
          },
          {
            "label": "Finish / Colour",
            "value": "Black & Phantom Gray / Eclipse Cool Touch"
          },
          {
            "label": "Location",
            "value": "Kashagawigamog Lake, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Rotax Twin 300 ACE Supercharged"
          },
          {
            "label": "Horsepower",
            "value": "600 HP Combined"
          },
          {
            "label": "Propulsion",
            "value": "Twin Jet Drive"
          },
          {
            "label": "Engine Hours",
            "value": "New · 0 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "155 L (41 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Scarab custom-matched trailer with brakes included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2023-scarab-215-id.webp",
        "alt": "2023 Scarab 215 ID — Kashagawigamog Lake, ON",
        "caption": "2023 Scarab 215 ID — Kashagawigamog Lake, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1f2903f1-77c9-426e-bce8-b0148985a456/CC78B134-27C3-4442-A821-31966F48B7FA-photo-5F7979DA-8FF1-4CB1-AA8E-BDE4A949F1A7.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 4",
        "caption": "2023 Scarab 215 ID — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/4f440594-d558-4b6c-a0f9-bf501a595b52/3A2D582C-89B6-4CBB-8A81-9261A39F35D9-photo-D6F120CE-D6D5-4DBC-BCBD-5463EE1B1590.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 5",
        "caption": "2023 Scarab 215 ID — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/22106189-4e42-4d87-a4c2-737c06bf4c6a/E62D7B73-0705-422A-B5DD-569D490602F4-photo-061192AA-EDB5-4084-A66D-C76D7175664F.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 6",
        "caption": "2023 Scarab 215 ID — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/8d256690-4e8b-4a41-9380-f9a1688e2711/ECE30EF1-ED3B-4CA0-8345-3C5F9B7E2F17-photo-763310F0-A7FE-4033-A088-62755206FB87.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 7",
        "caption": "2023 Scarab 215 ID — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7d69fc00-736b-4f2e-9a57-b4e937db99e1/3780867B-CD29-4CB0-8A30-128C823A54CF-photo-31025558-5383-4E0C-9747-B25E0CDCB236.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 8",
        "caption": "2023 Scarab 215 ID — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d11d6522-a64e-40e5-8a23-c1fe01f74f76/F0DD9945-44CE-492E-8F6E-F79B4DF2D806-photo-C1616E23-EA74-4996-94CB-F24187E293EF.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 9",
        "caption": "2023 Scarab 215 ID — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/2a510e12-1cac-43e2-b23d-d98ec3c257ad/30586DC9-3552-46B7-9053-D2A15D0E304F-photo-4D672429-CD6A-4D21-8C0A-CA6B423C02C3.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 10",
        "caption": "2023 Scarab 215 ID — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/abce9d25-7549-4210-8318-f8f53991ab2a/DBD1A128-7287-44C6-8593-03B4BA25FE0B-photo-273BFC26-0812-41F4-8442-3BDE6AC1D8A3.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 11",
        "caption": "2023 Scarab 215 ID — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/75a81d78-2356-48bb-9de7-274f32068166/C3D58EAD-E908-4453-BC05-CB4D6A1B5459-photo-DB43EBBB-57CC-45E5-A9A1-DAEA44DF0C5A.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 12",
        "caption": "2023 Scarab 215 ID — Detail View 12"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a85bf023-5601-48b0-b294-825d39e79759/261FFCE7-E3C6-4BAC-AAB9-7B993C172FCA-photo-DB9B4007-C7AB-4A59-80FC-C513E37711C6.jpg?format=1500w",
        "alt": "2023 Scarab 215 ID — Photo 13",
        "caption": "2023 Scarab 215 ID — Detail View 13"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2024_ski_sanger_215s",
    "stockNumber": "BD-2421",
    "slug": "2024-ski-sanger-215s",
    "legacyPaths": [
      "/2024-ski-sanger-215s"
    ],
    "year": 2024,
    "manufacturer": "Ski Sanger",
    "model": "215S",
    "title": "2024 Ski Sanger 215S",
    "boatType": "Wake / Surf",
    "priceCad": 105995,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Kashagawigamog Lake, ON",
    "lakeRegion": "Haliburton Highlands",
    "dateAdded": "2026-04-24",
    "summary": "Brand new, non-current 2024 Ski Sanger 215S surf boat with zero hours, Indmar Raptor 400 6.2L V8, triple 2,500 lb ballast system, forward arch wake tower, and Heater Craft cabin heater.",
    "description": [
      "Brand new, non-current 2024 Ski Sanger 215S surf boat with zero hours, powered by the proven Indmar Raptor 400 6.2L V8 inboard V-drive. Finished in black with grey and white marine upholstery, this 21-foot towboat is built to surf, wakeboard, and ski behind one versatile hull.",
      "Equipped with a triple ballast system (500 lbs up front and dual 1,000 lb rear tanks), forward arch wake tower, Heater Craft heater, Livorsi throttle with centre tab control, and a full mooring cover.",
      "Light, nimble, and straightforward to tow, launch, and store, this 215S is priced to move and located in the Haliburton Highlands."
    ],
    "highlights": [
      "Brand new, non-current 2024 towboat with 0 original hours",
      "Indmar Raptor 400 6.2L V8 inboard V-drive propulsion",
      "Triple ballast system: 500 lb bow + dual 1,000 lb stern tanks (2,500 lbs total)",
      "Forward arch wake tower & Livorsi throttle with centre tab control",
      "Heater Craft cockpit heater for spring and autumn Ontario sessions",
      "Matched tandem-axle trailer and full mooring cover included"
    ],
    "features": [
      "Brand new, non-current 2024 towboat with 0 original hours",
      "Indmar Raptor 400 6.2L V8 inboard V-drive propulsion",
      "Triple ballast system: 500 lb bow + dual 1,000 lb stern tanks (2,500 lbs total)",
      "Forward arch wake tower & Livorsi throttle with centre tab control",
      "Heater Craft cockpit heater for spring and autumn Ontario sessions",
      "Matched tandem-axle trailer and full mooring cover included"
    ],
    "inclusionNote": "Matched trailer, full mooring cover, and Heater Craft cabin heater included.",
    "ownershipHistory": "Brand-new, non-current 2024 model with zero engine hours and factory uni-body fibreglass hull construction.",
    "specs": {
      "lengthOverall": "21' 6\"",
      "lengthFeet": 21,
      "beam": "8' 0\"",
      "dryWeight": "3,200 lbs",
      "draft": "22 in",
      "fuelCapacity": "121 L (32 US gal)",
      "seatingCapacity": "10 Passengers",
      "seats": 10,
      "hullMaterial": "Fibreglass Uni-Body with Full-Length Stringers",
      "hullColour": "Black / Grey & White Interior",
      "propulsion": "V-Drive Inboard",
      "engineMake": "Indmar",
      "engineModel": "Raptor 400 6.2L V8",
      "horsepower": "400 HP",
      "engineHours": 0,
      "engineHoursDisplay": "New · 0 hrs",
      "fuelType": "Gasoline",
      "ballast": "2,500 lbs Triple System (500 lb front + 2x 1,000 lb rear)",
      "trailerIncluded": true,
      "trailerDetails": "Custom matched tandem-axle trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "21' 6\""
          },
          {
            "label": "Beam",
            "value": "8' 0\""
          },
          {
            "label": "Dry Weight",
            "value": "3,200 lbs"
          },
          {
            "label": "Draft",
            "value": "22 in"
          },
          {
            "label": "Seating Capacity",
            "value": "10 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass Uni-Body with Full-Length Stringers"
          },
          {
            "label": "Finish / Colour",
            "value": "Black / Grey & White Interior"
          },
          {
            "label": "Location",
            "value": "Kashagawigamog Lake, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Indmar Raptor 400 6.2L V8"
          },
          {
            "label": "Horsepower",
            "value": "400 HP"
          },
          {
            "label": "Propulsion",
            "value": "V-Drive Inboard"
          },
          {
            "label": "Engine Hours",
            "value": "New · 0 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "121 L (32 US gal)"
          },
          {
            "label": "Ballast System",
            "value": "2,500 lbs Triple System (500 lb front + 2x 1,000 lb rear)"
          },
          {
            "label": "Trailer",
            "value": "Custom matched tandem-axle trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2024-ski-sanger-215s.webp",
        "alt": "2024 Ski Sanger 215S — Kashagawigamog Lake, ON",
        "caption": "2024 Ski Sanger 215S — Kashagawigamog Lake, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/43795cfe-8ec5-437a-99b2-a80695e59ce8/C74EC939-2984-498E-B4F2-4C0B3591824A-photo-03CDF21A-6E1D-4FE5-8C0C-0A6FDF44FF4E.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 4",
        "caption": "2024 Ski Sanger 215S — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b0bd90a5-46ba-4e12-9e55-048768f114e9/4C6D6044-0317-4454-B264-FA29C93C3D36-photo-53A29694-7D61-41EA-BDF8-EC41CEC1669C.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 5",
        "caption": "2024 Ski Sanger 215S — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7513c2b1-dc35-4376-9071-b9e3dd9e35ef/966A98D2-D23F-45B4-8B17-3414F429D09D-photo-7AE5C45E-847D-42E0-9640-1A3E907200CD.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 6",
        "caption": "2024 Ski Sanger 215S — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0735e107-4769-4dfe-a6cd-c6ec0ce02f96/7DCE6FB1-3343-417A-988C-2E5A8A810DDA-photo-2FA92406-F1FF-4569-8777-0A9FD7DFDD39.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 7",
        "caption": "2024 Ski Sanger 215S — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/4f941b3b-e2bf-4cae-b816-d77defe88be5/8D05137F-0FDB-4749-8375-255EFA078754-photo-BD9975BF-A554-4FDA-BAD5-D7828AC7CE78.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 8",
        "caption": "2024 Ski Sanger 215S — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6984fb3a-765a-49b8-a99c-b19da03ceb56/B03E2E41-69EA-43D2-8280-5829308CE43B-photo-05265CE3-A83A-44D4-AC42-2986A8B965F2.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 9",
        "caption": "2024 Ski Sanger 215S — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d5231643-b9da-48d2-93bb-7d765fd8a1b3/A61E7F56-6EAA-4FC1-A661-E3E9508E93E8-photo-6B90ABED-7369-4657-AFD8-D68E8AC7B036.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 10",
        "caption": "2024 Ski Sanger 215S — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/3c1e7188-8143-49f8-b521-1993d900c936/D29FE595-1762-4495-9F2E-FDEDFBE45843-photo-807E61C8-EBEF-4923-B297-42E31143B5D8.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 11",
        "caption": "2024 Ski Sanger 215S — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/8cd4edc0-1a14-4979-8b6c-3dce5e31e8c0/017422B6-C063-4FCA-B1C2-17F199A8680F-photo-898AA7F8-1B6B-4424-AF3F-93BDD6F8399C.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 12",
        "caption": "2024 Ski Sanger 215S — Detail View 12"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9c5450cc-2128-41bf-adff-71bff351193c/EE16293F-A67E-4BC4-AA5A-8A9185F5A876-photo-3CC58B38-EE8D-41F5-B129-17149654AB12.jpg?format=1500w",
        "alt": "2024 Ski Sanger 215S — Photo 13",
        "caption": "2024 Ski Sanger 215S — Detail View 13"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_1998_hacker_craft_27_racer",
    "stockNumber": "BD-9827",
    "slug": "1998-hacker-craft-27-racer",
    "legacyPaths": [],
    "year": 1998,
    "manufacturer": "Hacker Craft",
    "model": "27 Racer",
    "title": "1998 Hacker Craft 27 Racer",
    "boatType": "Runabout / Classic",
    "priceCad": 220000,
    "currency": "USD",
    "status": "Available",
    "featured": true,
    "location": "Lake Muskoka, ON",
    "lakeRegion": "Muskoka Lakes",
    "dateAdded": "2026-04-23",
    "summary": "Museum-grade 1998 Hacker-Craft 27' Racer triple-cockpit mahogany runabout on Lake Muskoka with just 10 hours on its refreshed V8 powerplant. Priced at $220,000 USD.",
    "description": [
      "An extraordinary Lake Muskoka classic: this 1998 Hacker-Craft 27' Racer showcases handcrafted Honduran mahogany construction, gleaming multi-coat marine varnish, and unmistakable triple-cockpit lines built in the finest tradition of American wooden runabouts.",
      "With just 10 hours since mechanical commissioning, this 27-foot Racer delivers effortless V8 torque, poised rough-water handling across Lake Muskoka, and show-winning dockside presence at Port Carling and Lake Rosseau.",
      "Boathouse-kept in Muskoka and offered privately through Bentley Dockside. Priced in US Dollars ($220,000 USD); full inspection records and private boathouse viewing available by appointment with Bentley Dockside."
    ],
    "highlights": [
      "Handcrafted 27-foot Honduran mahogany Hacker-Craft Racer hull",
      "Only 10 hours since recent engine refresh / commissioning",
      "Classic triple-cockpit racer layout with stitched leather seating for 4",
      "Chrome-plated bronze deck hardware and vintage-styled helm instrumentation",
      "Exclusively freshwater boathouse-kept on Lake Muskoka",
      "Offered in USD ($220,000 USD) — private showings by appointment"
    ],
    "features": [
      "Handcrafted 27-foot Honduran mahogany Hacker-Craft Racer hull",
      "Only 10 hours since recent engine refresh / commissioning",
      "Classic triple-cockpit racer layout with stitched leather seating for 4",
      "Chrome-plated bronze deck hardware and vintage-styled helm instrumentation",
      "Exclusively freshwater boathouse-kept on Lake Muskoka",
      "Offered in USD ($220,000 USD) — private showings by appointment"
    ],
    "inclusionNote": "Boathouse-kept on Lake Muskoka; custom mooring cover included (no trailer).",
    "ownershipHistory": "Carefully preserved Lake Muskoka boathouse vessel with 10 hours on its current mechanical setup and meticulous varnish upkeep.",
    "specs": {
      "lengthOverall": "27' 0\"",
      "lengthFeet": 27,
      "beam": "7' 2\"",
      "dryWeight": "4,400 lbs",
      "draft": "24 in",
      "fuelCapacity": "189 L (50 US gal)",
      "seatingCapacity": "4 Passengers",
      "seats": 4,
      "hullMaterial": "Honduran Mahogany (West System Encapsulated)",
      "hullColour": "Varnished Mahogany / Classic Leather",
      "propulsion": "Direct-Drive Inboard",
      "engineMake": "Crusader / GM Marine",
      "engineModel": "Big-Block V8 Inboard",
      "horsepower": "400+ HP (Confirm with Broker)",
      "engineHours": 10,
      "engineHoursDisplay": "10 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": false,
      "trailerDetails": "Not included (boathouse-kept; transport can be arranged)"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "27' 0\""
          },
          {
            "label": "Beam",
            "value": "7' 2\""
          },
          {
            "label": "Dry Weight",
            "value": "4,400 lbs"
          },
          {
            "label": "Draft",
            "value": "24 in"
          },
          {
            "label": "Seating Capacity",
            "value": "4 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Honduran Mahogany (West System Encapsulated)"
          },
          {
            "label": "Finish / Colour",
            "value": "Varnished Mahogany / Classic Leather"
          },
          {
            "label": "Location",
            "value": "Lake Muskoka, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Crusader / GM Marine Big-Block V8 Inboard"
          },
          {
            "label": "Horsepower",
            "value": "400+ HP (Confirm with Broker)"
          },
          {
            "label": "Propulsion",
            "value": "Direct-Drive Inboard"
          },
          {
            "label": "Engine Hours",
            "value": "10 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "189 L (50 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Not included (boathouse-kept; transport can be arranged)"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/1998-hacker-craft-27-racer.webp",
        "alt": "1998 Hacker Craft 27 Racer — Lake Muskoka, ON",
        "caption": "1998 Hacker Craft 27 Racer — Lake Muskoka, ON"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2019_four_winns_210",
    "stockNumber": "BD-1921",
    "slug": "2019-four-winns-h210",
    "legacyPaths": [
      "/2018fourwinnsh210"
    ],
    "year": 2019,
    "manufacturer": "Four Winns",
    "model": "H210",
    "title": "2019 Four Winns H210",
    "boatType": "Bowrider",
    "priceCad": 69900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake of Bays, ON",
    "lakeRegion": "Muskoka / Lake of Bays",
    "dateAdded": "2026-04-22",
    "summary": "Clean, well-kept 2018 Four Winns H210 bowrider on Lake of Bays with 219 hours, Stable-Vee hull, extended swim platform, trailer, mooring covers, CloudPano 360° tour, and YouTube walkthrough.",
    "description": [
      "Experience the perfect combination of luxury, performance, and versatility with this beautiful 2018 Four Winns H210. Known for its exceptional craftsmanship, sporty Stable-Vee handling, and spacious layout, the H210 is an ideal choice for cruising, watersports, and entertaining family and friends.",
      "This bowrider features Four Winns' signature deep-reach open bow seating, comfortable wraparound cockpit, integrated extended swim platform, in-floor ski locker, and power-assisted steering. With just 219 hours, it is turnkey and ready for the lake.",
      "Trailer, mooring covers, and safety equipment are included."
    ],
    "highlights": [
      "Only 219 Original Hours on Lake of Bays, ON",
      "Four Winns Stable-Vee 20° Deep-V Performance Hull",
      "Deep-Reach Open Bow & Wraparound Cockpit Seating (8–10 Persons)",
      "Integrated Extended Swim Platform & In-Floor Ski Locker",
      "Power-Assisted Steering & Sterndrive Propulsion",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "features": [
      "Only 219 Original Hours on Lake of Bays, ON",
      "Four Winns Stable-Vee 20° Deep-V Performance Hull",
      "Deep-Reach Open Bow & Wraparound Cockpit Seating (8–10 Persons)",
      "Integrated Extended Swim Platform & In-Floor Ski Locker",
      "Power-Assisted Steering & Sterndrive Propulsion",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "inclusionNote": "Trailer, mooring covers, and safety equipment are included.",
    "ownershipHistory": "219 original hours on Lake of Bays, Muskoka. Complete with matching trailer, mooring covers, and safety equipment.",
    "specs": {
      "lengthOverall": "21.6 ft",
      "lengthFeet": 21,
      "beam": "8.4 ft",
      "dryWeight": "Approx. 3,450 lbs",
      "draft": "Confirm with Broker",
      "fuelCapacity": "40 US Gallons (151 L)",
      "seatingCapacity": "8 Passengers",
      "seats": 8,
      "hullMaterial": "Fiberglass (Stable-Vee)",
      "hullColour": "See Gallery",
      "propulsion": "Sterndrive w/ Power-Assisted Steering",
      "engineMake": "Sterndrive",
      "engineModel": "Sterndrive Inboard/Outboard",
      "horsepower": "Sterndrive Inboard/Outboard",
      "engineHours": 219,
      "engineHoursDisplay": "219 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Matched trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Capacities",
        "rows": [
          {
            "label": "Length Overall",
            "value": "21' 7\""
          },
          {
            "label": "Beam",
            "value": "8' 5\""
          },
          {
            "label": "Draft (Drive Down)",
            "value": "Approx. 33\""
          },
          {
            "label": "Dry Weight",
            "value": "Approx. 3,450 lbs"
          },
          {
            "label": "Fuel Capacity",
            "value": "40 US Gallons (151 L)"
          },
          {
            "label": "Deadrise",
            "value": "20° Stable-Vee"
          },
          {
            "label": "Passenger Capacity",
            "value": "8–10 Persons"
          }
        ]
      },
      {
        "title": "Propulsion & Inclusions",
        "rows": [
          {
            "label": "Engine Hours",
            "value": "219 Hours"
          },
          {
            "label": "Drive Type",
            "value": "Sterndrive w/ Power-Assisted Steering"
          },
          {
            "label": "Swim Platform",
            "value": "Integrated Extended Swim Platform"
          },
          {
            "label": "Storage",
            "value": "In-Floor Ski Locker & Under-Seat Compartments"
          },
          {
            "label": "Inclusions",
            "value": "Trailer, Mooring Covers & Safety Equipment Included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2019-four-winns-h210.webp",
        "alt": "2019 Four Winns H210 — Lake of Bays, ON",
        "caption": "2019 Four Winns H210 — Lake of Bays, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/8e9aba96-c3ee-4a40-ad29-dd20bff8edb1/A0B1D5D7-9D3D-48D1-8A3C-8D8E678CF934.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 2 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 2 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/89e9639d-a573-4741-baea-36ef3948cdf8/2B6688F9-B785-47C4-827E-02A71DB791B2.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 3 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 3 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7004fd0e-a969-4f7e-bfc5-7019760bff25/8CB5B830-F7D8-4345-9C28-0388B5528D60.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 4 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 4 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/5d158770-4211-42dc-923b-54d0d67ce256/862DDCA1-1834-4A3C-9BDF-645140D90796.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 5 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 5 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/362faaee-e10a-4730-b8de-40345ade34a7/2A580307-23B4-4F78-A843-A5C2AF8428BD.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 6 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 6 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/bf291234-6f29-4a57-86ce-c4fe13deab39/B83D4165-9735-4E97-8B57-E1F1A8EA5CB8.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 7 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 7 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/89980671-79dc-476e-b963-0ffe2cfe7f50/C3EC1B9E-C3E2-4769-B6A7-CCA121F3CAF4.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 8 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 8 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/cccc3a9f-2d25-4582-a2fa-d8f2f97e61c8/BED46CA6-C912-480E-B148-222DC454ED01.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 9 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 9 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b457cf7d-4201-4d78-9a85-523e52914246/FFF877D1-0CEF-4D5D-8269-F3874A56D76D.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 10 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 10 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/05646810-7d47-49eb-b00c-4339e362e92d/5E9C13AE-D116-4A29-B3DE-F3CB9528D79C.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 11 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 11 (Lake of Bays, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6859b513-0a3a-4908-a9b9-4cb910bac517/7E3976AB-EE38-4DED-9CED-7AF9F8DE271A.png",
        "alt": "2018 Four Winns H210 – Gallery Photograph 12 (Lake of Bays, ON)",
        "caption": "2018 Four Winns H210 – Gallery Photograph 12 (Lake of Bays, ON)"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/O8aPhV_lf",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/QegFICFmfJ4",
    "videoTour": {
      "title": "2019 Four Winns H210 — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2019 Four Winns H210 represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2019-four-winns-h210.webp",
      "embedUrl": "https://www.youtube.com/embed/QegFICFmfJ4"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2023_godfrey_monaco_23",
    "stockNumber": "BD-2323",
    "slug": "2023-godfrey-monaco-23-yamaha-175",
    "legacyPaths": [
      "/2023godfreymonaco"
    ],
    "year": 2023,
    "manufacturer": "Godfrey",
    "model": "Monaco 23', Yamaha 175",
    "title": "2023 Godfrey Monaco 23', Yamaha 175",
    "boatType": "Pontoon",
    "priceCad": 89900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Pigeon Lake, ON",
    "lakeRegion": "Kawartha Lakes",
    "dateAdded": "2026-04-21",
    "summary": "Pristine 2023 Godfrey Monaco 23' luxury tritoon on Pigeon Lake with only 54 hours on a Yamaha 175 HP four-stroke outboard, sophisticated grey & black finish, and Load Rite trailer.",
    "description": [
      "Experience premium comfort, refined styling, and exceptional versatility aboard this pristine 2023 Godfrey Monaco Tritoon. Finished in a sophisticated grey and black colour combination, this 23-foot luxury pontoon is equally suited to entertaining guests, cruising the lakes, and enjoying full summer days with family and friends.",
      "The spacious split-bench configuration provides generous seating for up to 14 passengers with an open centre walkthrough, while the Bimini top delivers welcome shade on bright afternoons.",
      "Triple-pontoon construction paired with a smooth Yamaha 175 HP four-stroke outboard (just 54 hours) delivers confident stability and effortless performance. Complete with a Load Rite trailer."
    ],
    "highlights": [
      "Yamaha 175 HP four-stroke outboard with only 54 original hours",
      "Triple-tube tritoon performance hull for superior ride stability",
      "Sophisticated grey and black exterior with split-bench lounge seating for 14",
      "Open centre walkthrough layout with full-coverage Bimini top",
      "Load Rite tandem-axle pontoon trailer included",
      "Freshwater-used and meticulously maintained in Kawartha Lakes"
    ],
    "features": [
      "Yamaha 175 HP four-stroke outboard with only 54 original hours",
      "Triple-tube tritoon performance hull for superior ride stability",
      "Sophisticated grey and black exterior with split-bench lounge seating for 14",
      "Open centre walkthrough layout with full-coverage Bimini top",
      "Load Rite tandem-axle pontoon trailer included",
      "Freshwater-used and meticulously maintained in Kawartha Lakes"
    ],
    "inclusionNote": "Load Rite pontoon trailer and Bimini top included.",
    "ownershipHistory": "Low-hour 2023 freshwater tritoon (54 hrs) presented in pristine condition on Pigeon Lake.",
    "specs": {
      "lengthOverall": "23' 0\"",
      "lengthFeet": 23,
      "beam": "8' 6\"",
      "dryWeight": "2,850 lbs",
      "draft": "18 in",
      "fuelCapacity": "170 L (45 US gal)",
      "seatingCapacity": "14 Passengers",
      "seats": 14,
      "hullMaterial": "Aluminum Triple-Tube Tritoon",
      "hullColour": "Grey & Black",
      "propulsion": "Outboard",
      "engineMake": "Yamaha",
      "engineModel": "F175 Four-Stroke",
      "horsepower": "175 HP",
      "engineHours": 54,
      "engineHoursDisplay": "54 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Load Rite tandem-axle trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "23' 0\""
          },
          {
            "label": "Beam",
            "value": "8' 6\""
          },
          {
            "label": "Dry Weight",
            "value": "2,850 lbs"
          },
          {
            "label": "Draft",
            "value": "18 in"
          },
          {
            "label": "Seating Capacity",
            "value": "14 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Aluminum Triple-Tube Tritoon"
          },
          {
            "label": "Finish / Colour",
            "value": "Grey & Black"
          },
          {
            "label": "Location",
            "value": "Pigeon Lake, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Yamaha F175 Four-Stroke"
          },
          {
            "label": "Horsepower",
            "value": "175 HP"
          },
          {
            "label": "Propulsion",
            "value": "Outboard"
          },
          {
            "label": "Engine Hours",
            "value": "54 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "170 L (45 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Load Rite tandem-axle trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2023-godfrey-monaco-23-yamaha-175.webp",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Pigeon Lake, ON",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Pigeon Lake, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6720a283-777f-43ca-842c-81e2cfba3db5/13e5260d-0398-432d-8788-d0b37db7b25d.png?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 4",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/03ccfc76-c3cc-4474-b71c-76aee102d4a2/IMG_8211.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 5",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9c8d7e34-fa78-47bb-b452-bbe72a0885b7/IMG_8209.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 6",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/e40078b8-382f-4dac-b8bf-74408cd8c3fa/IMG_8207.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 7",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/45aa120e-6e38-4ecd-bbff-7ed006a8df17/IMG_8206.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 8",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/c30bb876-31a6-4d5e-b421-851bc0c2a0f6/IMG_8204.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 9",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1f470c67-2658-4a8d-8079-27b30acffbce/IMG_8208.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 10",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/abc9821c-1f65-4e56-b04e-57cfac826f70/IMG_8210.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 11",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d7e465e1-38f5-4e10-ba8e-df65a2bddf9c/IMG_8203.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 12",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 12"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/c3232aff-79be-4381-b37f-da24360b1b57/IMG_8205.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 13",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 13"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/116028ea-639b-464a-bdaf-2d893f4a7812/IMG_8202.JPG?format=1500w",
        "alt": "2023 Godfrey Monaco 23', Yamaha 175 — Photo 14",
        "caption": "2023 Godfrey Monaco 23', Yamaha 175 — Detail View 14"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2023_berkshire_24_rfx",
    "stockNumber": "BD-2324",
    "slug": "2023-berkshire-24-rfx-mercury-200",
    "legacyPaths": [
      "/2023-berkshire-24-rfx"
    ],
    "year": 2023,
    "manufacturer": "Berkshire",
    "model": "24 RFX, Mercury 200",
    "title": "2023 Berkshire 24 RFX, Mercury 200",
    "boatType": "Pontoon",
    "priceCad": 89900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Simcoe, ON",
    "lakeRegion": "Lake Simcoe",
    "dateAdded": "2026-04-20",
    "summary": "Like-new 2023 Berkshire 24 RFX CTS tritoon on Lake Simcoe with just 15 hours on a Mercury 200 HP outboard, rear-facing RFX lounger layout, and balance of 7-year Mercury & lifetime Berkshire warranties.",
    "description": [
      "Pristine, like-new 2023 Berkshire 24 RFX CTS tritoon with just 15 original hours on its Mercury 200 HP outboard. Finished in a sharp black and silver exterior with crisp white and grey marine vinyl seating throughout and a black Bimini top.",
      "The sought-after RFX rear-facing lounger layout is built for long days cruising, swimming, and towing the kids on a tube—comfortably accommodating up to 14 guests.",
      "Backed by its triple-tube performance aluminum hull, the balance of the 7-year Mercury factory warranty, and Berkshire's lifetime structural manufacturer warranty."
    ],
    "highlights": [
      "Only 15 original hours on Mercury 200 HP FourStroke outboard",
      "Balance of 7-year Mercury warranty & Berkshire lifetime structural warranty",
      "Sought-after RFX rear-facing lounger deck layout (14-person capacity)",
      "Triple-tube performance aluminum hull (24' 5\" LOA, 8' 6\" beam)",
      "Black & silver exterior panels with white & grey marine vinyl interior",
      "Black Bimini top and stainless boarding ladder"
    ],
    "features": [
      "Only 15 original hours on Mercury 200 HP FourStroke outboard",
      "Balance of 7-year Mercury warranty & Berkshire lifetime structural warranty",
      "Sought-after RFX rear-facing lounger deck layout (14-person capacity)",
      "Triple-tube performance aluminum hull (24' 5\" LOA, 8' 6\" beam)",
      "Black & silver exterior panels with white & grey marine vinyl interior",
      "Black Bimini top and stainless boarding ladder"
    ],
    "inclusionNote": "Balance of factory warranties included; trailer not included (delivery available).",
    "ownershipHistory": "Virtually new Lake Simcoe freshwater vessel with just 15 total operating hours.",
    "specs": {
      "lengthOverall": "24' 5\"",
      "lengthFeet": 24,
      "beam": "8' 6\"",
      "dryWeight": "2,650 lbs",
      "draft": "18 in",
      "fuelCapacity": "140 L (37 US gal)",
      "seatingCapacity": "14 Passengers",
      "seats": 14,
      "hullMaterial": "Aluminum Triple-Tube Tritoon",
      "hullColour": "Black & Silver / White & Grey Vinyl",
      "propulsion": "Outboard",
      "engineMake": "Mercury",
      "engineModel": "200 FourStroke",
      "horsepower": "200 HP",
      "engineHours": 15,
      "engineHoursDisplay": "15 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": false,
      "trailerDetails": "Not included (local Lake Simcoe / Muskoka transport available)"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "24' 5\""
          },
          {
            "label": "Beam",
            "value": "8' 6\""
          },
          {
            "label": "Dry Weight",
            "value": "2,650 lbs"
          },
          {
            "label": "Draft",
            "value": "18 in"
          },
          {
            "label": "Seating Capacity",
            "value": "14 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Aluminum Triple-Tube Tritoon"
          },
          {
            "label": "Finish / Colour",
            "value": "Black & Silver / White & Grey Vinyl"
          },
          {
            "label": "Location",
            "value": "Lake Simcoe, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Mercury 200 FourStroke"
          },
          {
            "label": "Horsepower",
            "value": "200 HP"
          },
          {
            "label": "Propulsion",
            "value": "Outboard"
          },
          {
            "label": "Engine Hours",
            "value": "15 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "140 L (37 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Not included (local Lake Simcoe / Muskoka transport available)"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2023-berkshire-24-rfx-mercury-200.webp",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Lake Simcoe, ON",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Lake Simcoe, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/afce8f0e-270e-4081-a175-4bfa3967d2be/733757706_3073272036211455_2692223327083670833_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 4",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/3c58fb3a-725b-4c3d-a9d6-00f4b1831f3b/733802154_1465791138926417_8756709886872503245_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 5",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/835dd609-3fbb-4537-bccf-7a9f4395a807/729374975_27185950474360147_8506343740672616475_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 6",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9062851f-605c-4ec7-b972-0cac7b686c03/731213370_2124737818458131_908188600458033480_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 7",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a3605b0a-f41e-4761-bd6f-19eb9943cab6/733802149_998566919710167_7090531450268799536_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 8",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0ec5ef59-98ab-4b27-b32a-a529311c7f62/734705834_2001424020762148_4869483188931154793_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 9",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/764e2004-4006-492b-b78a-76f79cad9a40/Berkshire+24RFX+CTS+floor+plan.jpeg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 10",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/900f1145-4e25-4888-92dc-914d1c271113/734088597_2793006067724022_3527674816610626734_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 11",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/aeedb662-26f0-421d-8abd-7cd85500f89d/732151437_1508270790309155_3319311490565915441_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 12",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 12"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/555b672c-a023-496d-8234-537ff682ca83/731969412_1917547995615817_307388573165503900_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 13",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 13"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/07bbc0b7-60c2-47ee-a15e-c36fc4c5cc27/729374915_2057130015196999_6042930524442558634_n_dockside_hdr.jpg?format=1500w",
        "alt": "2023 Berkshire 24 RFX, Mercury 200 — Photo 14",
        "caption": "2023 Berkshire 24 RFX, Mercury 200 — Detail View 14"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2007_mastercraft_x15",
    "stockNumber": "BD-0715",
    "slug": "2007-mastercraft-x15",
    "legacyPaths": [
      "/2007mastercraftx15"
    ],
    "year": 2007,
    "manufacturer": "MasterCraft",
    "model": "X15",
    "title": "2007 MasterCraft X15",
    "boatType": "Wake / Surf",
    "priceCad": 44900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Kawartha Lakes, ON",
    "lakeRegion": "Kawartha Lakes",
    "dateAdded": "2026-04-19",
    "summary": "Versatile 21’8\" MasterCraft X15 V-drive towboat in Kawartha Lakes with 894 hours, Indmar V8 inboard, factory wakeboard tower, integrated ballast, seating for 14, CloudPano 360° tour, YouTube video, and trailer.",
    "description": [
      "Experience the perfect combination of performance, versatility, and heritage with the 2007 MasterCraft X15. Measuring 21 feet 8 inches (23'9\" with swim platform), the X15 offers a spacious wraparound cockpit, comfortable open bow seating for up to 14 passengers, and a modified deep-V hull that handles choppy water with confidence.",
      "Designed with watersports in mind, the X15 features an Indmar V8 inboard V-drive configuration, factory wakeboard tower with racks, integrated ballast system, speed control, rear sun pad, and generous in-floor and under-seat storage.",
      "Trailer, mooring covers, and safety equipment included."
    ],
    "highlights": [
      "Indmar V8 Inboard V-Drive (894 Hours)",
      "Factory Wakeboard Tower with Board Racks & Integrated Ballast",
      "Spacious 14-Passenger Wraparound Cockpit & Open Bow Layout",
      "Modified Deep-V Hull Built for Smooth Choppy-Water Rides",
      "Rear Sun Pad, Swim Platform & Wakeboarding Speed Control",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "features": [
      "Indmar V8 Inboard V-Drive (894 Hours)",
      "Factory Wakeboard Tower with Board Racks & Integrated Ballast",
      "Spacious 14-Passenger Wraparound Cockpit & Open Bow Layout",
      "Modified Deep-V Hull Built for Smooth Choppy-Water Rides",
      "Rear Sun Pad, Swim Platform & Wakeboarding Speed Control",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "inclusionNote": "Trailer, mooring covers, and safety equipment included.",
    "ownershipHistory": "894 engine hours in Kawartha Lakes, Ontario. Sold complete with trailer, mooring covers, and safety equipment. Walk through the vessel interactively via the CloudPano 360° tour and YouTube video.",
    "specs": {
      "lengthOverall": "21.7 ft",
      "lengthFeet": 21,
      "beam": "8.3 ft",
      "dryWeight": "Approx. 3,425–3,575 lbs",
      "draft": "Approx. 26.5\"",
      "fuelCapacity": "45 US Gallons (170 L)",
      "seatingCapacity": "14 Passengers",
      "seats": 14,
      "hullMaterial": "Fiberglass (Modified Deep-V)",
      "hullColour": "See Gallery",
      "propulsion": "Marine Inboard / Outboard",
      "engineMake": "Indmar",
      "engineModel": "Indmar V8 V-Drive (310–350 HP)",
      "horsepower": "350 HP",
      "engineHours": 894,
      "engineHoursDisplay": "894 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Matched trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Capacities",
        "rows": [
          {
            "label": "Length (w/ Swim Platform)",
            "value": "21' 8\" (23' 9\" w/ platform)"
          },
          {
            "label": "Beam",
            "value": "8' 4\""
          },
          {
            "label": "Draft",
            "value": "Approx. 26.5\""
          },
          {
            "label": "Dry Weight",
            "value": "Approx. 3,425–3,575 lbs"
          },
          {
            "label": "Fuel Capacity",
            "value": "45 US Gallons (170 L)"
          },
          {
            "label": "Passenger / Weight Capacity",
            "value": "14 Persons / 2,325 lbs"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Indmar V8 (5.7L) Inboard V-Drive"
          },
          {
            "label": "Engine Hours",
            "value": "894 Hours"
          },
          {
            "label": "Watersports Gear",
            "value": "Factory Wakeboard Tower, Racks, Ballast & Speed Control"
          },
          {
            "label": "Inclusions",
            "value": "Trailer, Mooring Covers & Safety Equipment Included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2007-mastercraft-x15.webp",
        "alt": "2007 MasterCraft X15 — Kawartha Lakes, ON",
        "caption": "2007 MasterCraft X15 — Kawartha Lakes, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/3797d744-7f16-43b6-aee3-09b90c110495/MasterCraft_HDR_06.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 2 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 2 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d1ce0a65-0485-4f1e-a67a-b8b2d5bb3f06/MasterCraft_HDR_10.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 3 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 3 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0b2276f2-fc4d-4d48-b798-b7d5d6af6117/MasterCraft_HDR_04.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 4 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 4 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/66deec6c-e5ed-4779-9903-0b438508f996/MasterCraft_HDR_02.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 5 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 5 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d58b4f2c-5147-4fab-8250-d4562fb545d1/MasterCraft_HDR_03.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 6 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 6 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9de48d39-bf82-483c-960d-30a4218374f7/MasterCraft_HDR_05.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 7 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 7 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/48416e65-edef-4b67-a59e-f825bde13078/MasterCraft_HDR_08.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 8 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 8 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/42471ab3-060d-4b15-a19f-c6a52ae69780/MasterCraft_HDR_09.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 9 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 9 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/099a59f7-9e07-44c5-be42-c8bc3e345875/MasterCraft_HDR_11.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 10 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 10 (Kawartha Lakes, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/f7d0adfe-8f39-4d05-9b59-4b6de4d62785/MasterCraft_HDR_01.jpg",
        "alt": "2007 MasterCraft X15 – Gallery Photograph 11 (Kawartha Lakes, ON)",
        "caption": "2007 MasterCraft X15 – Gallery Photograph 11 (Kawartha Lakes, ON)"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/5DonxSGJk",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/nLUWuMC6Qkk",
    "videoTour": {
      "title": "2007 MasterCraft X15 — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2007 MasterCraft X15 represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2007-mastercraft-x15.webp",
      "embedUrl": "https://www.youtube.com/embed/nLUWuMC6Qkk"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2022_nauticstar_dc203",
    "stockNumber": "BD-2203",
    "slug": "2022-nauticstar-dc203",
    "legacyPaths": [
      "/2022nauticstar203"
    ],
    "year": 2022,
    "manufacturer": "NauticStar",
    "model": "DC203",
    "title": "2022 NauticStar DC203",
    "boatType": "Bowrider",
    "priceCad": 64900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Vernon, ON",
    "lakeRegion": "Huntsville / Muskoka",
    "dateAdded": "2026-04-18",
    "summary": "Versatile 2022 NauticStar 203DC dual console on Lake Vernon with only 69–70 hours on a Yamaha 150 HP four-stroke outboard, brand-new SeaDek flooring, trailer, CloudPano 360° tour, and YouTube video.",
    "description": [
      "Discover the perfect combination of comfort, versatility, and performance with this 2022 NauticStar 203DC. Designed for families who love spending time on the water, this 20'3\" dual-console boat delivers an exceptional balance of relaxed cruising, watersports, and fishing.",
      "Powered by a quiet, fuel-efficient Yamaha 150 HP four-stroke outboard with just 69–70 hours, it features a protective walk-through windshield, comfortable bow and cockpit seating for 8, brand-new SeaDek marine flooring, and ample integrated storage compartments.",
      "Trailer, mooring covers, and safety equipment included."
    ],
    "highlights": [
      "Yamaha 150 HP Four-Stroke Outboard with Only 69–70 Hours",
      "Brand-New SeaDek Marine Flooring Installed",
      "20’3\" Dual-Console Layout with Protective Walk-Through Windshield",
      "Spacious Bow & Cockpit Seating for 8 Passengers",
      "47-Gallon Fuel Capacity for Full-Day Lake Cruising",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "features": [
      "Yamaha 150 HP Four-Stroke Outboard with Only 69–70 Hours",
      "Brand-New SeaDek Marine Flooring Installed",
      "20’3\" Dual-Console Layout with Protective Walk-Through Windshield",
      "Spacious Bow & Cockpit Seating for 8 Passengers",
      "47-Gallon Fuel Capacity for Full-Day Lake Cruising",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "inclusionNote": "Trailer, mooring covers, and safety equipment included.",
    "ownershipHistory": "Excellent condition with just 69–70 original hours on Lake Vernon near Huntsville, Ontario. Newly upgraded with SeaDek flooring and sold complete with trailer, mooring covers, and safety equipment.",
    "specs": {
      "lengthOverall": "20.3 ft",
      "lengthFeet": 20,
      "beam": "8.5 ft",
      "dryWeight": "Confirm with Broker",
      "draft": "Confirm with Broker",
      "fuelCapacity": "Approx. 47 US Gallons (178 L)",
      "seatingCapacity": "8 Passengers",
      "seats": 8,
      "hullMaterial": "Fiberglass",
      "hullColour": "See Gallery",
      "propulsion": "Marine Inboard / Outboard",
      "engineMake": "Yamaha",
      "engineModel": "Yamaha 150 HP Four-Stroke",
      "horsepower": "150 HP",
      "engineHours": 69,
      "engineHoursDisplay": "69 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Matched trailer included"
    },
    "specGroups": [
      {
        "title": "Specifications & Features",
        "rows": [
          {
            "label": "Length Overall",
            "value": "20' 3\""
          },
          {
            "label": "Beam",
            "value": "8' 6\""
          },
          {
            "label": "Engine",
            "value": "Yamaha 150 HP Four-Stroke Outboard"
          },
          {
            "label": "Engine Hours",
            "value": "69–70 Hours"
          },
          {
            "label": "Fuel Capacity",
            "value": "Approx. 47 US Gallons (178 L)"
          },
          {
            "label": "Flooring",
            "value": "Brand-New SeaDek Marine Flooring"
          },
          {
            "label": "Windshield",
            "value": "Walk-Through Dual-Console Windshield"
          },
          {
            "label": "Inclusions",
            "value": "Trailer, Mooring Covers & Safety Equipment Included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2022-nauticstar-dc203.webp",
        "alt": "2022 NauticStar DC203 — Lake Vernon, ON",
        "caption": "2022 NauticStar DC203 — Lake Vernon, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/f294811c-9d2b-4d93-978b-f6b83da1217b/F48C9515-3718-4D3A-8F7B-C54A5D79F421.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 2 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 2 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/80386bc7-3ae7-473c-a049-fb8afd588bc2/CD134A65-5A3C-4E27-89AF-3B0D13441D40.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 3 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 3 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/5c8a1b31-40dd-4a91-a498-d8f512cfce87/8D440B4B-8617-4A1F-BDB1-5DA8063F3694.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 4 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 4 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6a230fd1-0425-45dc-8e87-6fca56742036/72DA3F05-5FEC-481F-8011-3749BF5CE3C8.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 5 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 5 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/7a85bfbc-32c7-44e0-9590-3a5c92565f8d/F97971CD-C36F-4EE7-9964-70667DCBD40B.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 6 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 6 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/97047465-d4aa-4de1-bd6e-9361924f0faf/763442A2-C549-448C-A538-34928111A975.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 7 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 7 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d7137cb0-b489-4788-99d7-42b76cc1eb91/E54188C1-0D33-42EA-801D-979B422BE70E.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 8 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 8 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/fdd7536d-4466-4da7-ab65-8c1e7dcd4e7d/7BF0D697-EFD4-4757-9631-9129CA7FC3A0.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 9 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 9 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/8db6db82-3ceb-44eb-8eff-4e91eb3f18a4/5EFE7509-2095-48A3-9BB1-5817E6607D75.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 10 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 10 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/dba644fe-c3ab-4086-948a-faceeabc1dd9/0417414B-A93E-49CF-8A05-08F932441568.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 11 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 11 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/92ad4d82-4b72-4160-9c82-1ac211edc73b/02EA9FBB-2F71-429F-B69C-49CC01C4EC02.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 12 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 12 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d812dc28-cde9-4376-8f54-ef88a027035d/095D5322-A97B-4E9E-959F-7D61AFD8E070.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 13 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 13 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/64d95e6a-ddbe-4a99-a20a-6c5e058e4b80/9D272833-FD76-4496-8237-4747202808E1.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 14 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 14 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/52abb48d-6c8d-4c7a-ae53-bfd80497f09e/1A33C8F6-2E1C-4B4A-BF3A-ECA4E1E3D385.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 15 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 15 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/b28c0bba-3361-442f-968d-0e5b92c163ff/2933E073-A9EF-4555-A009-04DE40EC18EF.png",
        "alt": "2022 NauticStar 203DC – Gallery Photograph 16 (Lake Vernon, ON)",
        "caption": "2022 NauticStar 203DC – Gallery Photograph 16 (Lake Vernon, ON)"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/2fGtkFjiF",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/Dinhn2FrTX4",
    "videoTour": {
      "title": "2022 NauticStar DC203 — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2022 NauticStar DC203 represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2022-nauticstar-dc203.webp",
      "embedUrl": "https://www.youtube.com/embed/Dinhn2FrTX4"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2008_super_air_nautique_236",
    "stockNumber": "BD-0823",
    "slug": "2008-nautique-super-air-nautique-236",
    "legacyPaths": [
      "/2007-super-air-nautique-236"
    ],
    "year": 2008,
    "manufacturer": "Nautique",
    "model": "Super Air Nautique 236",
    "title": "2008 Nautique Super Air Nautique 236",
    "boatType": "Wake / Surf",
    "priceCad": 44900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Simcoe, ON",
    "lakeRegion": "Lake Simcoe",
    "dateAdded": "2026-04-17",
    "summary": "Spacious 23-foot Super Air Nautique 236 wake and surf towboat on Lake Simcoe with 644 hours, aluminum wakeboard tower, seating for 14, CloudPano 360° tour, YouTube walkthrough, and matching red tandem trailer.",
    "description": [
      "The Super Air Nautique 236 is a proven 23-foot wakeboarding and wakesurfing boat that pairs dedicated Correct Craft watersports performance with a remarkably spacious interior rated for 14 passengers.",
      "Finished in a clean white exterior with red-accented upholstery, this 236 features an aluminum wakeboard tower with board racks, expansive rear sunpad, and full swim platform (25' 4.5\" overall with platform).",
      "Complete with a matching red tandem-axle Nautique trailer, interactive CloudPano 360° virtual tour, and full YouTube video walkthrough."
    ],
    "highlights": [
      "Proven Correct Craft V-drive wakeboarding & wakesurfing hull (644 hrs)",
      "Generous 14-passenger cockpit with red-accented marine upholstery",
      "Aluminum wakeboard tower with integrated board racks & large rear sunpad",
      "25' 4.5\" overall length with swim platform & 51 US gal fuel capacity",
      "Matching red tandem-axle Nautique trailer included",
      "Full CloudPano 360° tour and YouTube video walkthrough available"
    ],
    "features": [
      "Proven Correct Craft V-drive wakeboarding & wakesurfing hull (644 hrs)",
      "Generous 14-passenger cockpit with red-accented marine upholstery",
      "Aluminum wakeboard tower with integrated board racks & large rear sunpad",
      "25' 4.5\" overall length with swim platform & 51 US gal fuel capacity",
      "Matching red tandem-axle Nautique trailer included",
      "Full CloudPano 360° tour and YouTube video walkthrough available"
    ],
    "inclusionNote": "Matching red tandem-axle Nautique trailer included.",
    "ownershipHistory": "Freshwater Ontario V-drive towboat with 644 hours located on Lake Simcoe. Complete walkthrough video and 360° tour available for remote inspection.",
    "specs": {
      "lengthOverall": "23' 0\" (25' 4.5\" w/ platform)",
      "lengthFeet": 23,
      "beam": "8' 4\"",
      "dryWeight": "4,300 lbs",
      "draft": "28 in",
      "fuelCapacity": "193 L (51 US gal)",
      "seatingCapacity": "14 Passengers",
      "seats": 14,
      "hullMaterial": "Fibreglass",
      "hullColour": "White with Red Accents",
      "propulsion": "V-Drive Inboard",
      "engineMake": "PCM",
      "engineModel": "V8 Inboard (Confirm Spec)",
      "horsepower": "330–343 HP",
      "engineHours": 644,
      "engineHoursDisplay": "644 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Matching red tandem-axle Nautique trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "23' 0\" (25' 4.5\" w/ platform)"
          },
          {
            "label": "Beam",
            "value": "8' 4\""
          },
          {
            "label": "Dry Weight",
            "value": "4,300 lbs"
          },
          {
            "label": "Draft",
            "value": "28 in"
          },
          {
            "label": "Seating Capacity",
            "value": "14 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass"
          },
          {
            "label": "Finish / Colour",
            "value": "White with Red Accents"
          },
          {
            "label": "Location",
            "value": "Lake Simcoe, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "PCM V8 Inboard (Confirm Spec)"
          },
          {
            "label": "Horsepower",
            "value": "330–343 HP"
          },
          {
            "label": "Propulsion",
            "value": "V-Drive Inboard"
          },
          {
            "label": "Engine Hours",
            "value": "644 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "193 L (51 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Matching red tandem-axle Nautique trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2008-nautique-super-air-nautique-236.webp",
        "alt": "2008 Nautique Super Air Nautique 236 — Lake Simcoe, ON",
        "caption": "2008 Nautique Super Air Nautique 236 — Lake Simcoe, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1794799795102-L8OP0XII6XKAXBDCYZA0/4DA6FDBE-7A82-4405-964A-8A09D495B5C6.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 4",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1794799763133-FHG87T0ZLYASJLMKCL6A/14F8D5B1-009A-4C8C-9970-F33357CD6D81.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 5",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1794799715137-3H1IE1LH5LYOUE88MQTB/30A9CA74-9959-4197-ACB5-5AD6372DF722.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 6",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/877f8542-08c8-468b-9f2c-852701b2d83d/A1C2D0E1-59FE-4E49-92B6-3F390CB8CAF2.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 7",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0a363904-eaee-4ee7-a97a-c0a5d99da00c/C979D576-6C5B-4AD3-9DF0-2EF348EECB19.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 8",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/cd3d2b07-0c09-4c49-91d5-089a2cb6db71/8BCF8B0B-3680-4591-9774-8BD5E4A25BDE.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 9",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a985491f-bbc8-44a6-8d4f-37a6525bd22e/E7E45784-C731-434F-9916-D0D7CDEC813C.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 10",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/acdb120c-2b1b-4f90-baff-89f5e49ae92c/52DFF267-A713-46B9-B650-AC849E75541A.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 11",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/809aabc8-42ea-41a8-8253-c83a593abc11/CB0DF463-5FD0-4885-A9B8-88DFD4EF7B49.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 12",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 12"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/696cd89e-4254-4b28-8066-c0fdc31e3a1e/30A9CA74-9959-4197-ACB5-5AD6372DF722.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 13",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 13"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6d5d4d2b-814f-4b62-b999-8389deabcee5/14F8D5B1-009A-4C8C-9970-F33357CD6D81.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 14",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 14"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/e659c788-81cb-4a15-8ff3-d72c5de9b582/4DA6FDBE-7A82-4405-964A-8A09D495B5C6.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 15",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 15"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a0327651-5d25-439d-89b0-786423baa16a/8875EB4C-BD73-47A8-BEC4-B664E98AC9D2.png?format=1500w",
        "alt": "2008 Nautique Super Air Nautique 236 — Photo 16",
        "caption": "2008 Nautique Super Air Nautique 236 — Detail View 16"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/q4udZewnO",
    "youtubeEmbedUrl": "https://www.youtube.com/embed/FzHLB3Rm-MY",
    "videoTour": {
      "title": "2008 Nautique Super Air Nautique 236 — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2008 Nautique Super Air Nautique 236 represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2008-nautique-super-air-nautique-236.webp",
      "embedUrl": "https://www.youtube.com/embed/FzHLB3Rm-MY"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2009_chris_craft_launch_28",
    "stockNumber": "BD-0928",
    "slug": "2009-chris-craft-heritage-launch-28",
    "legacyPaths": [],
    "year": 2009,
    "manufacturer": "Chris-Craft",
    "model": "Heritage Launch 28",
    "title": "2009 Chris-Craft Heritage Launch 28",
    "boatType": "Runabout / Classic",
    "priceCad": 99900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Muskoka, ON",
    "lakeRegion": "Muskoka Lakes",
    "dateAdded": "2026-04-16",
    "summary": "Iconic 2009 Chris-Craft Heritage Edition Launch 28 on Lake Muskoka with 350 hours, signature teak appointments, spacious 10-passenger bowrider layout, and timeless Muskoka styling.",
    "description": [
      "Few boats feel more naturally at home on Lake Muskoka than the Chris-Craft Launch 28 Heritage Edition. Measuring 28 feet overall with a flared classic bow and rich teak deck accents, the Launch 28 blends heritage elegance with modern big-lake capability.",
      "With 350 freshwater hours and comfortable seating for up to 10 guests, it is tailored for unhurried sunset cruises, cocktail runs to Port Carling, and effortless multi-generation cottage outings.",
      "Boathouse-kept on Lake Muskoka and represented directly by Bentley Dockside. Contact us for the complete mechanical summary, equipment list, and private dockside viewing."
    ],
    "highlights": [
      "Heritage Edition teak foredeck, covering boards, and swim platform trim",
      "28-foot deep-V hull engineered for smooth Lake Muskoka chop handling",
      "350 freshwater operating hours with seating for 10 guests",
      "Enclosed head compartment and generous cockpit storage",
      "Boathouse-kept in Muskoka with private showings by appointment"
    ],
    "features": [
      "Heritage Edition teak foredeck, covering boards, and swim platform trim",
      "28-foot deep-V hull engineered for smooth Lake Muskoka chop handling",
      "350 freshwater operating hours with seating for 10 guests",
      "Enclosed head compartment and generous cockpit storage",
      "Boathouse-kept in Muskoka with private showings by appointment"
    ],
    "inclusionNote": "Boathouse-kept on Lake Muskoka; mooring cover included (no trailer).",
    "ownershipHistory": "Freshwater Lake Muskoka boathouse vessel with 350 hours. Full service records and viewing appointments coordinated directly through Bentley Dockside.",
    "specs": {
      "lengthOverall": "28' 0\"",
      "lengthFeet": 28,
      "beam": "10' 0\"",
      "dryWeight": "7,200 lbs",
      "draft": "35 in",
      "fuelCapacity": "548 L (145 US gal)",
      "seatingCapacity": "10 Passengers",
      "seats": 10,
      "hullMaterial": "Fibreglass with Heritage Teak Trim",
      "hullColour": "Classic Chris-Craft Finish",
      "propulsion": "Twin Sterndrive",
      "engineMake": "Volvo Penta / MerCruiser",
      "engineModel": "Twin V8 (Confirm Spec)",
      "horsepower": "Twin V8 Power",
      "engineHours": 350,
      "engineHoursDisplay": "350 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": false,
      "trailerDetails": "Not included (boathouse-kept; transport can be arranged)"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "28' 0\""
          },
          {
            "label": "Beam",
            "value": "10' 0\""
          },
          {
            "label": "Dry Weight",
            "value": "7,200 lbs"
          },
          {
            "label": "Draft",
            "value": "35 in"
          },
          {
            "label": "Seating Capacity",
            "value": "10 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass with Heritage Teak Trim"
          },
          {
            "label": "Finish / Colour",
            "value": "Classic Chris-Craft Finish"
          },
          {
            "label": "Location",
            "value": "Lake Muskoka, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Volvo Penta / MerCruiser Twin V8 (Confirm Spec)"
          },
          {
            "label": "Horsepower",
            "value": "Twin V8 Power"
          },
          {
            "label": "Propulsion",
            "value": "Twin Sterndrive"
          },
          {
            "label": "Engine Hours",
            "value": "350 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "548 L (145 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Not included (boathouse-kept; transport can be arranged)"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2009-chris-craft-heritage-launch-28.webp",
        "alt": "2009 Chris-Craft Heritage Launch 28 — Lake Muskoka, ON",
        "caption": "2009 Chris-Craft Heritage Launch 28 — Lake Muskoka, ON"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_1988_sutphen_200_super_pacer",
    "stockNumber": "BD-8820",
    "slug": "1988-sutphen-200-super-pacer",
    "legacyPaths": [
      "/1988sutphen"
    ],
    "year": 1988,
    "manufacturer": "Sutphen",
    "model": "200 Super Pacer",
    "title": "1988 Sutphen 200 Super Pacer",
    "boatType": "Performance",
    "priceCad": 29900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Rosseau, ON",
    "lakeRegion": "Muskoka Lakes",
    "dateAdded": "2026-04-15",
    "summary": "Classic 1988 Sutphen 200 Super Pacer 22-foot offshore performance runabout on Lake Rosseau with 350 hours and unmistakable vintage go-fast heritage.",
    "description": [
      "A rare opportunity to own a piece of true offshore performance history on Lake Rosseau: this 1988 Sutphen 200 Super Pacer brings hand-laid deep-V hull pedigree, crisp lines, and visceral V8 performance in a manageable 22-foot footprint.",
      "With 350 hours and seating for 5, the Super Pacer cuts smoothly through big-lake chop while offering an authentic, driver-focused cockpit experience.",
      "Located on Lake Rosseau and offered through Bentley Dockside at $29,900 CAD. Contact Bentley Dockside directly for full mechanical details and to schedule a private inspection."
    ],
    "highlights": [
      "Hand-laid deep-V Sutphen performance hull built for rough-water speed",
      "22-foot classic offshore runabout profile with 5-person cockpit",
      "350 freshwater hours on V8 sterndrive power",
      "Located directly on Lake Rosseau, Muskoka",
      "Accessible entry into classic Muskoka performance boating at $29,900 CAD"
    ],
    "features": [
      "Hand-laid deep-V Sutphen performance hull built for rough-water speed",
      "22-foot classic offshore runabout profile with 5-person cockpit",
      "350 freshwater hours on V8 sterndrive power",
      "Located directly on Lake Rosseau, Muskoka",
      "Accessible entry into classic Muskoka performance boating at $29,900 CAD"
    ],
    "inclusionNote": "Located on Lake Rosseau, ON (trailer not included).",
    "ownershipHistory": "Freshwater Muskoka classic performance vessel with 350 hours; offered directly from Lake Rosseau.",
    "specs": {
      "lengthOverall": "22' 0\"",
      "lengthFeet": 22,
      "beam": "7' 6\"",
      "dryWeight": "3,100 lbs",
      "draft": "30 in",
      "fuelCapacity": "189 L (50 US gal)",
      "seatingCapacity": "5 Passengers",
      "seats": 5,
      "hullMaterial": "Fibreglass Deep-V",
      "hullColour": "Classic Performance Finish",
      "propulsion": "Sterndrive",
      "engineMake": "MerCruiser",
      "engineModel": "V8 Performance Sterndrive",
      "horsepower": "V8 Performance",
      "engineHours": 350,
      "engineHoursDisplay": "350 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": false,
      "trailerDetails": "Not included (Muskoka transport can be arranged)"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "22' 0\""
          },
          {
            "label": "Beam",
            "value": "7' 6\""
          },
          {
            "label": "Dry Weight",
            "value": "3,100 lbs"
          },
          {
            "label": "Draft",
            "value": "30 in"
          },
          {
            "label": "Seating Capacity",
            "value": "5 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass Deep-V"
          },
          {
            "label": "Finish / Colour",
            "value": "Classic Performance Finish"
          },
          {
            "label": "Location",
            "value": "Lake Rosseau, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "MerCruiser V8 Performance Sterndrive"
          },
          {
            "label": "Horsepower",
            "value": "V8 Performance"
          },
          {
            "label": "Propulsion",
            "value": "Sterndrive"
          },
          {
            "label": "Engine Hours",
            "value": "350 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "189 L (50 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Not included (Muskoka transport can be arranged)"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/1988-sutphen-200-super-pacer.webp",
        "alt": "1988 Sutphen 200 Super Pacer — Lake Rosseau, ON",
        "caption": "1988 Sutphen 200 Super Pacer — Lake Rosseau, ON"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_1957_shepherd_22_runabout",
    "stockNumber": "BD-5722",
    "slug": "1957-shepherd-22-runabout",
    "legacyPaths": [
      "/1957shepherd22"
    ],
    "year": 1957,
    "manufacturer": "Shepherd",
    "model": "22 Runabout",
    "title": "1957 Shepherd 22 Runabout",
    "boatType": "Runabout / Classic",
    "priceCad": 44900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Vernon, ON",
    "lakeRegion": "Huntsville / Muskoka",
    "dateAdded": "2026-04-14",
    "summary": "Timeless Canadian-built 1957 Shepherd 22’ wooden runabout powered by a Chevrolet Inline-6 with V-drive inboard propulsion, complete with trailer, mooring covers, and CloudPano 360° tour.",
    "description": [
      "Experience the elegance and craftsmanship of a bygone era with this 1957 Shepherd 22' Runabout, a stunning example of Canada's rich wooden boatbuilding heritage. Built by the renowned Shepherd Boat Works, this 22-foot classic embodies the timeless styling, beautiful wooden construction, and distinctive character that have made Shepherd boats prized by antique boating enthusiasts and Muskoka collectors.",
      "Powered by a Chevrolet inline 6-cylinder gasoline engine paired with a classic V-drive propulsion system, the layout preserves the graceful proportions and vintage boating experience of mid-century Canadian runabouts.",
      "Trailer, mooring covers, and safety equipment included."
    ],
    "highlights": [
      "Authentic 1957 Canadian-Built Shepherd Boat Works 22’ Wooden Runabout",
      "Chevrolet Inline 6-Cylinder Gasoline Engine with V-Drive Propulsion",
      "Classic 6-Passenger Seating & Mid-Century Varnished Woodwork",
      "Show-Ready Muskoka Collector Piece with CloudPano 360° Virtual Tour",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "features": [
      "Authentic 1957 Canadian-Built Shepherd Boat Works 22’ Wooden Runabout",
      "Chevrolet Inline 6-Cylinder Gasoline Engine with V-Drive Propulsion",
      "Classic 6-Passenger Seating & Mid-Century Varnished Woodwork",
      "Show-Ready Muskoka Collector Piece with CloudPano 360° Virtual Tour",
      "Trailer, Mooring Covers & Safety Equipment Included"
    ],
    "inclusionNote": "Trailer, mooring covers, and safety equipment included.",
    "ownershipHistory": "Preserved Canadian wooden boat heritage located on Lake Vernon in Huntsville, Ontario. Sold with trailer, mooring covers, and safety equipment.",
    "specs": {
      "lengthOverall": "22.0 ft",
      "lengthFeet": 22,
      "beam": "Confirm with Broker",
      "dryWeight": "Confirm with Broker",
      "draft": "Confirm with Broker",
      "fuelCapacity": "Confirm with Broker",
      "seatingCapacity": "6 Passengers",
      "seats": 6,
      "hullMaterial": "Classic Wood",
      "hullColour": "See Gallery",
      "propulsion": "Marine Inboard / Outboard",
      "engineMake": "Chevrolet",
      "engineModel": "Chevrolet Inline-6 (V-Drive)",
      "horsepower": "Chevrolet Inline-6 (V-Drive)",
      "engineHours": 0,
      "engineHoursDisplay": "Vintage",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Matched trailer included"
    },
    "specGroups": [
      {
        "title": "Vessel Specifications",
        "rows": [
          {
            "label": "Year",
            "value": "1957"
          },
          {
            "label": "Manufacturer",
            "value": "Shepherd Boat Works (Canada)"
          },
          {
            "label": "Model",
            "value": "22' Runabout"
          },
          {
            "label": "Length",
            "value": "22 ft"
          },
          {
            "label": "Hull Construction",
            "value": "Wood"
          },
          {
            "label": "Engine & Propulsion",
            "value": "Chevrolet Inline 6-Cylinder · Inboard V-Drive"
          },
          {
            "label": "Seating Capacity",
            "value": "6 Persons"
          },
          {
            "label": "Inclusions",
            "value": "Trailer, Mooring Covers & Safety Equipment Included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/1957-shepherd-22-runabout.webp",
        "alt": "1957 Shepherd 22 Runabout — Lake Vernon, ON",
        "caption": "1957 Shepherd 22 Runabout — Lake Vernon, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575718445-LQ1SEJRUO0XR4NYIDHMS/4D49CA95-889B-4A2E-A9E2-138A97598BE8.jpg",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 2 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 2 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575752181-BOP6UAPQPLXF3PAAXZD0/85304590-E2A8-433E-8A25-50EE9AB23E4B.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 3 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 3 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575841754-OG90PR1PFIZCOWJITT72/2A4AEDF3-AC54-4D68-BAC5-1C8F9568CF01.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 4 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 4 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575870683-N6F9BZH6T1SW3294S3Y8/3C2F3E73-18F4-4CB7-B90B-E2ADA40231E1.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 5 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 5 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575891215-KDVB6PZN6DTBQJOXSNRO/B98A564B-7CB7-43D9-B1AE-3AF2594B0B94.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 6 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 6 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575913476-5SZTLZDB5Y6VGT9GTSGN/6A7F126A-993B-46D5-A974-B52C616DCB7C.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 7 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 7 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575951320-HNSEVRK8DMF24KK9GB12/CBC579CB-63F3-4BE8-90E0-730CA8670EB7.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 8 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 8 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793575976087-0E0NYY2COJIOQ5L39F8Y/9E28E61A-F821-4870-A7C4-D301920360DD.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 9 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 9 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576015563-423WBBA5D5PR69I501BP/35E4CB63-CC01-4C35-AE28-A60B0E41577D.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 10 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 10 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576035939-6NP5CVVPLVRM6P1CL59Z/EC1A0316-C6C4-4944-9BD0-8879CAAE5915.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 11 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 11 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576086397-GN075OTWHZCN1I03SGUC/BABED45D-C585-40F1-B357-A54320745C91.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 12 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 12 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576114712-LMIHI7NCXBX14DX37Z2A/04530B26-7DA0-4179-A531-2A52A0410A58.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 13 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 13 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576119686-4YD24RTN9XZK0EWHDVV9/91434EF7-E188-4369-9E78-456A77CA5092.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 14 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 14 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576168969-K95E3P9DCZ5AVD4MRXVZ/59782C72-E687-463D-B485-AB24B024A8E5.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 15 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 15 (Lake Vernon, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1793576180805-66S9T2FRZM8TMRPWN25E/F6A1B538-7C28-410F-BEB8-21D893173F55.png",
        "alt": "1957 Shepherd 22 Runabout – Gallery Photograph 16 (Lake Vernon, ON)",
        "caption": "1957 Shepherd 22 Runabout – Gallery Photograph 16 (Lake Vernon, ON)"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/oTfMaJCxZ",
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2019_yamaha_212x_surf",
    "stockNumber": "BD-1912",
    "slug": "2019-yamaha-212x-surf-twin-engine",
    "legacyPaths": [],
    "year": 2019,
    "manufacturer": "Yamaha",
    "model": "212X SURF, Twin Engine",
    "title": "2019 Yamaha 212X SURF, Twin Engine",
    "boatType": "Jet Boat",
    "priceCad": 67900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Vernon, ON",
    "lakeRegion": "Huntsville / Muskoka",
    "dateAdded": "2026-04-13",
    "summary": "Versatile 2019 Yamaha 212X SURF twin-engine jet boat on Lake Vernon with only 130 hours, factory surf & ballast package, wake tower, seating for 10, and matched trailer included.",
    "description": [
      "Designed for families who want wakesurfing capability, twin-engine reliability, and effortless shallow-water access in one sleek package, this 2019 Yamaha 212X SURF has just 130 freshwater hours on Lake Vernon.",
      "Powered by Yamaha's renowned twin 1.8L High Output marine jet engines with Articulating Keel handling, it eliminates exposed propellers behind the boat while offering factory ballast, folding wake tower, premium sound, and Yamaha's signature two-tier stern lounge.",
      "Seating up to 10 guests and complete with its custom-matched Yamaha tandem-axle trailer, this 212X SURF is turnkey for the upcoming season."
    ],
    "highlights": [
      "Twin 1.8L Yamaha High Output marine jet engines — only 130 hours",
      "Factory 212X surf ballast system & forward-swept aluminum wake tower",
      "Propeller-free stern lounge and swim platform ideal for kids & surfers",
      "Connext touchscreen helm control with cruise assist and No Wake Mode",
      "Spacious 22-foot deck rated for 10 passengers",
      "Matched Yamaha tandem-axle trailer included"
    ],
    "features": [
      "Twin 1.8L Yamaha High Output marine jet engines — only 130 hours",
      "Factory 212X surf ballast system & forward-swept aluminum wake tower",
      "Propeller-free stern lounge and swim platform ideal for kids & surfers",
      "Connext touchscreen helm control with cruise assist and No Wake Mode",
      "Spacious 22-foot deck rated for 10 passengers",
      "Matched Yamaha tandem-axle trailer included"
    ],
    "inclusionNote": "Matched tandem-axle trailer included. Located on Lake Vernon, ON.",
    "ownershipHistory": "Low-hour freshwater 2019 Yamaha 212X SURF (130 hrs) cleanly kept on Lake Vernon in Huntsville / Muskoka.",
    "specs": {
      "lengthOverall": "21' 3\"",
      "lengthFeet": 22,
      "beam": "8' 6\"",
      "dryWeight": "3,651 lbs",
      "draft": "19 in",
      "fuelCapacity": "189 L (50 US gal)",
      "seatingCapacity": "10 Passengers",
      "seats": 10,
      "hullMaterial": "Fibreglass",
      "hullColour": "Yamaha 212X Graphics",
      "propulsion": "Twin Internal Jet Drive",
      "engineMake": "Yamaha",
      "engineModel": "Twin 1.8L High Output",
      "horsepower": "360 HP Combined",
      "engineHours": 130,
      "engineHoursDisplay": "130 hrs",
      "fuelType": "Gasoline",
      "ballast": "1,100 lbs Factory Triple Ballast",
      "trailerIncluded": true,
      "trailerDetails": "Matched Yamaha tandem-axle trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "21' 3\""
          },
          {
            "label": "Beam",
            "value": "8' 6\""
          },
          {
            "label": "Dry Weight",
            "value": "3,651 lbs"
          },
          {
            "label": "Draft",
            "value": "19 in"
          },
          {
            "label": "Seating Capacity",
            "value": "10 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass"
          },
          {
            "label": "Finish / Colour",
            "value": "Yamaha 212X Graphics"
          },
          {
            "label": "Location",
            "value": "Lake Vernon, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Yamaha Twin 1.8L High Output"
          },
          {
            "label": "Horsepower",
            "value": "360 HP Combined"
          },
          {
            "label": "Propulsion",
            "value": "Twin Internal Jet Drive"
          },
          {
            "label": "Engine Hours",
            "value": "130 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "189 L (50 US gal)"
          },
          {
            "label": "Ballast System",
            "value": "1,100 lbs Factory Triple Ballast"
          },
          {
            "label": "Trailer",
            "value": "Matched Yamaha tandem-axle trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2019-yamaha-212x-surf-twin-engine.webp",
        "alt": "2019 Yamaha 212X SURF, Twin Engine — Lake Vernon, ON",
        "caption": "2019 Yamaha 212X SURF, Twin Engine — Lake Vernon, ON"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2014_malibu_wakesetter_vlx",
    "stockNumber": "BD-1422",
    "slug": "2014-malibu-wakesetter-vlx",
    "legacyPaths": [
      "/2014malibuwaksettervlx"
    ],
    "year": 2014,
    "manufacturer": "Malibu",
    "model": "Wakesetter VLX",
    "title": "2014 Malibu Wakesetter VLX",
    "boatType": "Wake / Surf",
    "priceCad": 98900,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Lake Joseph, ON",
    "lakeRegion": "Muskoka Lakes",
    "dateAdded": "2026-04-12",
    "summary": "Proven 2014 Malibu Wakesetter 21 VLX on Lake Joseph with 450 hours, 350 HP Indmar Monsoon 5.7L V8, Malibu Illusion G3 wake tower, Launch System ballast up to 2,350 lbs, and YouTube walkthrough video.",
    "description": [
      "Experience exceptional watersports performance aboard the 2014 Malibu Wakesetter VLX. One of Malibu's most popular wake boats, the VLX combines impressive wakeboarding performance, surf capabilities, precision handling, and premium craftsmanship.",
      "Measuring 21'6\" with an 8'4\" beam, the Wakesetter VLX features spacious wraparound cockpit seating, open bow seating, rear sun deck, swim platform, Illusion G3 wake tower with speakers and board racks, Bimini top, and Malibu Launch System ballast (up to 2,350 lbs max factory ballast). Powered by the 350 HP Indmar Monsoon 5.7L V8 V-drive with 450 hours.",
      "Mooring covers and safety equipment included (no trailer)."
    ],
    "highlights": [
      "Indmar Monsoon 5.7L V8 (350 HP) V-Drive with 450 Hours",
      "Malibu Illusion G3 Wake Tower with Tower Speakers & Wakeboard Racks",
      "Malibu Launch System Ballast (900 lbs Standard / 2,350 lbs Max Factory)",
      "Spacious Wraparound Cockpit, Open Bow & Rear Sun Deck",
      "Bimini Top, Swim Platform, Mooring Covers & Safety Gear Included"
    ],
    "features": [
      "Indmar Monsoon 5.7L V8 (350 HP) V-Drive with 450 Hours",
      "Malibu Illusion G3 Wake Tower with Tower Speakers & Wakeboard Racks",
      "Malibu Launch System Ballast (900 lbs Standard / 2,350 lbs Max Factory)",
      "Spacious Wraparound Cockpit, Open Bow & Rear Sun Deck",
      "Bimini Top, Swim Platform, Mooring Covers & Safety Gear Included"
    ],
    "inclusionNote": "Mooring covers and safety equipment included (no trailer).",
    "ownershipHistory": "450 hours on Lake Joseph, Muskoka. Includes mooring covers and safety equipment (no trailer). Watch the full YouTube walkthrough video below.",
    "specs": {
      "lengthOverall": "21.5 ft",
      "lengthFeet": 22,
      "beam": "8.3 ft",
      "dryWeight": "3,700 lbs",
      "draft": "Confirm with Broker",
      "fuelCapacity": "155 L (41 US Gal)",
      "seatingCapacity": "16 Passengers",
      "seats": 16,
      "hullMaterial": "Fibreglass",
      "hullColour": "See Gallery",
      "propulsion": "Marine Inboard / Outboard",
      "engineMake": "Indmar",
      "engineModel": "Indmar Monsoon 5.7L V8 (350 HP)",
      "horsepower": "350 HP",
      "engineHours": 450,
      "engineHoursDisplay": "450 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": false,
      "trailerDetails": "Not included (transport available)"
    },
    "specGroups": [
      {
        "title": "Dimensions & Ballast",
        "rows": [
          {
            "label": "Length",
            "value": "21' 6\""
          },
          {
            "label": "Beam",
            "value": "8' 4\""
          },
          {
            "label": "Dry Weight",
            "value": "3,700 lbs"
          },
          {
            "label": "Fuel Capacity",
            "value": "155 L (41 US Gal)"
          },
          {
            "label": "Passenger Capacity",
            "value": "14–16 Persons"
          },
          {
            "label": "Ballast Capacity",
            "value": "900 lbs Standard / 2,350 lbs Max Factory"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Indmar Monsoon 5.7L V8 — 350 HP (V-Drive)"
          },
          {
            "label": "Engine Hours",
            "value": "450 Hours"
          },
          {
            "label": "Tower & Audio",
            "value": "Malibu Illusion G3 Wake Tower, Tower Speakers & Board Racks"
          },
          {
            "label": "Inclusions",
            "value": "Bimini Top, Mooring Covers & Safety Equipment (No Trailer)"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2014-malibu-wakesetter-vlx.webp",
        "alt": "2014 Malibu Wakesetter VLX — Lake Joseph, ON",
        "caption": "2014 Malibu Wakesetter VLX — Lake Joseph, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/124f9cf2-504e-4c9f-b29e-712c9bab2bc5/IMG_7289.PNG",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 2 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 2 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/d8da784f-d64c-4366-9ca3-b5149ce9569b/AE6320CF-DA69-40F1-BE28-850DB7007BC5.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 3 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 3 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/9efe773d-b932-434c-97cf-296b062e651d/DED9F83B-9D83-41A9-BA1A-1083BF329D56.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 4 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 4 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/3f205fca-07d1-4cac-b49c-bc6f59e48611/09CF1A16-AEC6-46A3-A93B-1B07D7E90A14.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 5 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 5 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/74d8f7e3-310e-4e62-899d-4d23fd2a7284/4440CBBC-3AB5-4735-BF34-D138AB623DF5.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 6 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 6 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/00ee82bc-7ed2-439f-a53b-c40ac12b3535/64D1F08A-0898-4977-9DF4-5CF48CF9F010.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 7 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 7 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/ad0b7427-d36e-41d3-8da2-d7cd4844ca56/4272712B-33AF-4C3F-A61E-755DCEE1CFED.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 8 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 8 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/5f72f006-f782-452e-baa2-a3296ec2b860/88DCBE29-F54A-4753-9450-D4923B71D280.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 9 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 9 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/6ea83ac3-219f-49ba-acb8-3f922ca571a5/B07E8C6A-96FF-4924-A677-37CB03E60AC5.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 10 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 10 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/de55ddca-b7b8-449c-b61f-3980050e98dc/E7F8DB20-C74E-4CB3-B1B4-248601D5B98B.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 11 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 11 (Lake Joseph, ON)"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/a8c47d63-95c4-4a83-99f4-5b20721ac378/16031B69-67F5-4F88-B830-DC12355EA506.png",
        "alt": "2014 Malibu Wakesetter VLX – Gallery Photograph 12 (Lake Joseph, ON)",
        "caption": "2014 Malibu Wakesetter VLX – Gallery Photograph 12 (Lake Joseph, ON)"
      }
    ],
    "youtubeEmbedUrl": "https://www.youtube.com/embed/tUGEJb9ACaM",
    "videoTour": {
      "title": "2014 Malibu Wakesetter VLX — Brokerage Video Walkthrough",
      "duration": "Walkthrough Video",
      "description": "Full dockside and interior walkthrough of this 2014 Malibu Wakesetter VLX represented by Bentley Dockside.",
      "thumbnailUrl": "/src/assets/images/inventory/2014-malibu-wakesetter-vlx.webp",
      "embedUrl": "https://www.youtube.com/embed/tUGEJb9ACaM"
    },
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2025_four_winns_h2",
    "stockNumber": "BD-2502",
    "slug": "2025-four-winns-h2",
    "legacyPaths": [],
    "year": 2025,
    "manufacturer": "Four Winns",
    "model": "H2",
    "title": "2025 Four Winns H2",
    "boatType": "Bowrider",
    "priceCad": 91995,
    "currency": "CAD",
    "status": "Available",
    "featured": false,
    "location": "Kashagawigamog Lake, ON",
    "lakeRegion": "Haliburton Highlands",
    "dateAdded": "2026-04-11",
    "summary": "Brand new 2025 Four Winns H2 20-foot luxury bowrider with zero hours, refined contemporary helm, seating for 8, and custom matched trailer included.",
    "description": [
      "Step into brand-new 2025 design with this zero-hour Four Winns H2 bowrider. Combining vertical-stem modern styling, sculpted cross-stitched upholstery, and Four Winns' signature Stable-Vee hull, the H2 punches well above its 20-foot footprint.",
      "Accommodating up to 8 passengers with an intuitive walkthrough transom, generous bow lounge, and crisp digital helm instrumentation, it is effortlessly trailered, launched, and docked at any Muskoka or Haliburton boathouse.",
      "Offered brand new with zero hours and a custom matched trailer included, located in the Haliburton Highlands."
    ],
    "highlights": [
      "Brand new 2025 model with 0 original hours",
      "Four Winns Stable-Vee hull for fast planing and level cornering",
      "Contemporary vertical-stem styling & tailored cross-stitched seating for 8",
      "Digital helm displays with clean ergonomic switch layout",
      "Walkthrough stern sunpad & full-width swim platform",
      "Matched Four Winns trailer included"
    ],
    "features": [
      "Brand new 2025 model with 0 original hours",
      "Four Winns Stable-Vee hull for fast planing and level cornering",
      "Contemporary vertical-stem styling & tailored cross-stitched seating for 8",
      "Digital helm displays with clean ergonomic switch layout",
      "Walkthrough stern sunpad & full-width swim platform",
      "Matched Four Winns trailer included"
    ],
    "inclusionNote": "Brand new 2025 vessel with 0 hours and matched trailer included.",
    "ownershipHistory": "Brand-new 2025 inventory unit with zero hours and full manufacturer warranty eligibility.",
    "specs": {
      "lengthOverall": "20' 1\"",
      "lengthFeet": 20,
      "beam": "8' 5\"",
      "dryWeight": "3,300 lbs",
      "draft": "33 in",
      "fuelCapacity": "151 L (40 US gal)",
      "seatingCapacity": "8 Passengers",
      "seats": 8,
      "hullMaterial": "Fibreglass (Stable-Vee)",
      "hullColour": "Contemporary Four Winns Finish",
      "propulsion": "Sterndrive / Outboard",
      "engineMake": "MerCruiser / Volvo Penta",
      "engineModel": "Factory 2025 Powertrain",
      "horsepower": "200–250 HP",
      "engineHours": 0,
      "engineHoursDisplay": "New · 0 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Custom matched Four Winns trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "20' 1\""
          },
          {
            "label": "Beam",
            "value": "8' 5\""
          },
          {
            "label": "Dry Weight",
            "value": "3,300 lbs"
          },
          {
            "label": "Draft",
            "value": "33 in"
          },
          {
            "label": "Seating Capacity",
            "value": "8 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass (Stable-Vee)"
          },
          {
            "label": "Finish / Colour",
            "value": "Contemporary Four Winns Finish"
          },
          {
            "label": "Location",
            "value": "Kashagawigamog Lake, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "MerCruiser / Volvo Penta Factory 2025 Powertrain"
          },
          {
            "label": "Horsepower",
            "value": "200–250 HP"
          },
          {
            "label": "Propulsion",
            "value": "Sterndrive / Outboard"
          },
          {
            "label": "Engine Hours",
            "value": "New · 0 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "151 L (40 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Custom matched Four Winns trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2025-four-winns-h2.webp",
        "alt": "2025 Four Winns H2 — Kashagawigamog Lake, ON",
        "caption": "2025 Four Winns H2 — Kashagawigamog Lake, ON"
      }
    ],
    "dataSource": "verified-site-audit"
  },
  {
    "id": "bd_2022_boston_whaler_160",
    "stockNumber": "BD-2216",
    "slug": "2022-boston-whaler-160",
    "legacyPaths": [
      "/sold2022bostonwhaler"
    ],
    "year": 2022,
    "manufacturer": "Boston Whaler",
    "model": "160",
    "title": "2022 Boston Whaler 160",
    "boatType": "Fishing",
    "priceCad": 37000,
    "currency": "CAD",
    "status": "Sold",
    "featured": false,
    "location": "Lake of Bays, ON",
    "lakeRegion": "Muskoka / Lake of Bays",
    "dateAdded": "2026-04-10",
    "soldDate": "October 2025",
    "summary": "SOLD — Virtually brand-new 2022 Boston Whaler 160 Super Sport on Lake of Bays with just 3 original hours, Mercury 90 HP outboard, boathouse-kept since new, trailer, and CloudPano 360° tour.",
    "description": [
      "An exceptional opportunity that brought together a discerning buyer and a virtually showroom-new 2022 Boston Whaler 160 Super Sport with just 3 original hours on the hull and Mercury 90 HP FourStroke outboard.",
      "Exclusively boathouse-kept on a lift on Lake of Bays since new and professionally serviced and winterized annually, this 160 Super Sport still carried original factory stickers alongside its legendary unsinkable Unibond construction.",
      "Sold through Bentley Dockside complete with its galvanized trailer and full CloudPano 360° virtual inspection. Looking for a similar Boston Whaler or considering selling yours in Muskoka? Contact Bentley Dockside."
    ],
    "highlights": [
      "SOLD — Only 3 original hours on boat and Mercury 90 HP outboard",
      "Exclusively boathouse-kept on a lift on Lake of Bays since new",
      "Professionally serviced and winterized every season",
      "Legendary Boston Whaler unsinkable Unibond fibreglass hull",
      "Galvanized factory trailer included",
      "Documented with full CloudPano 360° tour"
    ],
    "features": [
      "SOLD — Only 3 original hours on boat and Mercury 90 HP outboard",
      "Exclusively boathouse-kept on a lift on Lake of Bays since new",
      "Professionally serviced and winterized every season",
      "Legendary Boston Whaler unsinkable Unibond fibreglass hull",
      "Galvanized factory trailer included",
      "Documented with full CloudPano 360° tour"
    ],
    "inclusionNote": "Sold complete with galvanized trailer. Contact Bentley Dockside to source a similar Boston Whaler.",
    "ownershipHistory": "One-owner Lake of Bays boathouse-lift vessel with 3 original hours and annual dealer winterization. Sold by Bentley Dockside.",
    "specs": {
      "lengthOverall": "16' 2\"",
      "lengthFeet": 16,
      "beam": "6' 10\"",
      "dryWeight": "1,060 lbs",
      "draft": "10 in",
      "fuelCapacity": "49 L (13 US gal)",
      "seatingCapacity": "6 Passengers",
      "seats": 6,
      "hullMaterial": "Fibreglass (Unsinkable Unibond)",
      "hullColour": "Classic Desert Tan / White",
      "propulsion": "Outboard",
      "engineMake": "Mercury",
      "engineModel": "90 ELPT FourStroke",
      "horsepower": "90 HP",
      "engineHours": 3,
      "engineHoursDisplay": "3 hrs",
      "fuelType": "Gasoline",
      "trailerIncluded": true,
      "trailerDetails": "Galvanized Boston Whaler trailer included"
    },
    "specGroups": [
      {
        "title": "Dimensions & Hull",
        "rows": [
          {
            "label": "Length Overall (LOA)",
            "value": "16' 2\""
          },
          {
            "label": "Beam",
            "value": "6' 10\""
          },
          {
            "label": "Dry Weight",
            "value": "1,060 lbs"
          },
          {
            "label": "Draft",
            "value": "10 in"
          },
          {
            "label": "Seating Capacity",
            "value": "6 Passengers"
          },
          {
            "label": "Hull Material",
            "value": "Fibreglass (Unsinkable Unibond)"
          },
          {
            "label": "Finish / Colour",
            "value": "Classic Desert Tan / White"
          },
          {
            "label": "Location",
            "value": "Lake of Bays, ON"
          }
        ]
      },
      {
        "title": "Propulsion & Equipment",
        "rows": [
          {
            "label": "Engine",
            "value": "Mercury 90 ELPT FourStroke"
          },
          {
            "label": "Horsepower",
            "value": "90 HP"
          },
          {
            "label": "Propulsion",
            "value": "Outboard"
          },
          {
            "label": "Engine Hours",
            "value": "3 hrs"
          },
          {
            "label": "Fuel Type",
            "value": "Gasoline"
          },
          {
            "label": "Fuel Capacity",
            "value": "49 L (13 US gal)"
          },
          {
            "label": "Trailer",
            "value": "Galvanized Boston Whaler trailer included"
          }
        ]
      }
    ],
    "images": [
      {
        "url": "/src/assets/images/inventory/2022-boston-whaler-160.webp",
        "alt": "2022 Boston Whaler 160 — Lake of Bays, ON",
        "caption": "2022 Boston Whaler 160 — Lake of Bays, ON"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/46ee0f94-4be9-43c8-ba7c-f4f662d6dd3b/4F8D3145-885D-4C7E-8885-F5197FB9A1AB.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 4",
        "caption": "2022 Boston Whaler 160 — Detail View 4"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/e6473589-d192-4c56-8656-48c4e3ae2e07/34570C2C-188A-4AA2-9EF3-1C41C717B76C.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 5",
        "caption": "2022 Boston Whaler 160 — Detail View 5"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/4653b009-a3c7-48ba-a16c-c6af6cb3636c/31A81781-D0B4-4B25-B5AF-9B856A3F5622.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 6",
        "caption": "2022 Boston Whaler 160 — Detail View 6"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/1eb4d17b-7c2f-43b3-be0f-043dc8d2c89f/F958883B-C2B6-4865-8B0C-BA116CAD9A84.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 7",
        "caption": "2022 Boston Whaler 160 — Detail View 7"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0dad8be2-2829-482c-bf4f-a6a16b2466b0/3F64D0D4-1992-4272-86C3-D77770C78CBF.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 8",
        "caption": "2022 Boston Whaler 160 — Detail View 8"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/50bb5cc8-7e68-45a2-bead-b38caee352ab/5524842D-AA44-4A0B-A411-679FC216F631.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 9",
        "caption": "2022 Boston Whaler 160 — Detail View 9"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/888cf9da-9259-42b5-93e6-61ca69bd468b/C5DF758D-27B3-4430-92C7-7D5736D82CFA.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 10",
        "caption": "2022 Boston Whaler 160 — Detail View 10"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/e02f21b5-f1e8-485e-9382-0620ab226224/454D826B-692D-4BCB-B67A-AC957936BF21.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 11",
        "caption": "2022 Boston Whaler 160 — Detail View 11"
      },
      {
        "url": "https://images.squarespace-cdn.com/content/v1/6abdb4b13e8c51392a8ca5e2/0a179f62-a38c-4d46-823a-86011b70a2c1/8F854AF4-2A89-4620-B48E-D1FE1555E203.PNG?format=1500w",
        "alt": "2022 Boston Whaler 160 — Photo 12",
        "caption": "2022 Boston Whaler 160 — Detail View 12"
      }
    ],
    "cloudPanoUrl": "https://app.cloudpano.com/tours/8KaXZwtFu",
    "dataSource": "verified-site-audit"
  }
];
