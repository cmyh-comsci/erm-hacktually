// Landmarks and routes: the Angeles City transit network
const SAKAY_KULIAT_DATA = {
    landmarks: [
        { id: "sm-clark", name: "SM City Clark / Main Gate", shortName: "SM Clark", coords: [15.1674, 120.5802] },
        { id: "astro-park", name: "Astro Park / Checkpoint", shortName: "Astro Park", coords: [15.1642, 120.5878] },
        { id: "dau-terminal", name: "Dau Bus Terminal", shortName: "Dau Terminal", coords: [15.1768, 120.5891] },
        { id: "friendship", name: "Friendship Highway / Korea Town", shortName: "Friendship", coords: [15.1618, 120.5562] },
        { id: "marisol", name: "Marisol / Ninoy Aquino", shortName: "Marisol", coords: [15.1541, 120.5925] },
        { id: "auf", name: "Angeles University Foundation (AUF)", shortName: "AUF", coords: [15.1456, 120.5948] },
        { id: "hau", name: "Holy Angel University (HAU)", shortName: "HAU", coords: [15.1332, 120.5901] },
        { id: "holy-rosary", name: "Holy Rosary Parish Church", shortName: "Holy Rosary", coords: [15.1346, 120.5878] },
        { id: "jenra-mall", name: "Jenra Mall / Miranda", shortName: "Jenra Mall", coords: [15.1361, 120.5912] },
        { id: "nepo-mart", name: "Nepo Mart / Quad", shortName: "Nepo Mart", coords: [15.1319, 120.5885] },
        { id: "pampang-market", name: "Pampang Public Market", shortName: "Pampang Market", coords: [15.1415, 120.5798] },
        { id: "city-hall", name: "Angeles City Hall", shortName: "City Hall", coords: [15.1585, 120.6088] },
        { id: "marquee-mall", name: "Marquee Mall", shortName: "Marquee Mall", coords: [15.1614, 120.6095] },
        { id: "sm-telabastagan", name: "SM City Telabastagan", shortName: "SM Telabastagan", coords: [15.1118, 120.6012] },
        { id: "villa-teresa", name: "Villa Teresa / L&S", shortName: "Villa Teresa", coords: [15.1255, 120.5842] }
    ],
    routes: [
        {
            routeId: "JEEP-BEIGE-01", transportType: "Jeepney", colorName: "Beige", colorHex: "#D8B480", textInk: "#1A1A1A",
            signboardLabel: "M GATE - FRIENDSHIP",
            destinationLabel: "Main Gate - Friendship/Korea Town",
            stops: ["sm-clark", "astro-park", "friendship"],
            boardingPoints: {
                "sm-clark": { en: "SM City Clark / Main Gate terminal bay along Perimeter Road (Don Juico Ave).", tl: "Sumakay sa SM Clark / Main Gate terminal sa may Perimeter Road (Don Juico Ave)." },
                "astro-park": { en: "Main Gate loading zone near Don Juico Ave entrance.", tl: "Mag-abang sa Main Gate loading zone malapit sa kanto ng Don Juico Ave." },
                "friendship": { en: "Wait along Friendship Highway / Korea Town commercial strip.", tl: "Mag-abang sa kahabaan ng Friendship Highway / Korea Town." }
            },
            dropOffPoints: {
                "friendship": { en: "Ask the driver to drop you off along Friendship Highway / Korea Town.", tl: "Sabihin sa driver 'Friendship / Korea Town lang po' sa Don Juico Ave." },
                "sm-clark": { en: "Alight at Main Gate / SM City Clark terminal.", tl: "Bumaba sa Main Gate / SM City Clark terminal." },
                "astro-park": { en: "Alight at Main Gate corner before Astro Park.", tl: "Bumaba sa kanto ng Main Gate bago mag-Astro Park." }
            },
            pathCoordinates: [[15.1674, 120.5802], [15.1642, 120.5878], [15.1631, 120.5680], [15.1618, 120.5562]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-GREY-02", transportType: "Jeepney", colorName: "Grey", colorHex: "#6E767D", textInk: "#FFFFFF",
            signboardLabel: "C'POINT - BALIBAGO - HI'WAY",
            destinationLabel: "Check Point - Balibago - Highway",
            stops: ["sm-clark", "astro-park", "auf", "jenra-mall", "pampang-market"],
            boardingPoints: {
                "sm-clark": { en: "Board at SM City Clark / Checkpoint highway bay facing Balibago.", tl: "Sumakay sa SM Clark / Checkpoint highway bay papuntang Balibago." },
                "astro-park": { en: "Wait along MacArthur Highway across Astro Park / Checkpoint.", tl: "Mag-abang sa MacArthur Highway sa tapat ng Astro Park / Checkpoint." },
                "auf": { en: "Board along MacArthur Highway in front of AUF.", tl: "Sumakay sa MacArthur Highway sa tapat ng AUF." },
                "jenra-mall": { en: "Wait near Jenra Mall / Plaridel St. corner.", tl: "Mag-abang malapit sa Jenra Mall / kanto ng Plaridel St." },
                "pampang-market": { en: "Board at Pampang Public Market / Crossing jeepney lane.", tl: "Sumakay sa Pampang Public Market / Crossing jeepney lane." }
            },
            dropOffPoints: {
                "auf": { en: "Alight at AUF pedestrian overpass along MacArthur Highway.", tl: "Bumaba sa AUF pedestrian overpass sa MacArthur Highway." },
                "jenra-mall": { en: "Alight at Jenra Mall / Miranda St. corner.", tl: "Bumaba sa Jenra Mall / kanto ng Miranda St." },
                "pampang-market": { en: "Alight at Pampang Public Market / Crossing.", tl: "Bumaba sa Pampang Public Market / Crossing." },
                "astro-park": { en: "Alight at Astro Park / Checkpoint corner.", tl: "Bumaba sa kanto ng Astro Park / Checkpoint." }
            },
            pathCoordinates: [[15.1674, 120.5802], [15.1642, 120.5878], [15.1456, 120.5948], [15.1361, 120.5912], [15.1415, 120.5798]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-WHITE-03", transportType: "Jeepney", colorName: "White", colorHex: "#F4F4F0", textInk: "#1A1A1A",
            signboardLabel: "C'POINT - HENSONVILLE - HOLY",
            destinationLabel: "Check Point - Hensonville - Holy Rosary Church",
            stops: ["astro-park", "marisol", "hau", "holy-rosary"],
            boardingPoints: {
                "astro-park": { en: "Board near 21st Street / Checkpoint Balibago terminal.", tl: "Sumakay malapit sa 21st Street / Checkpoint Balibago terminal." },
                "marisol": { en: "Wait along Hensonville / Marisol inner road.", tl: "Mag-abang sa kalsada ng Hensonville / Marisol." },
                "hau": { en: "Wait outside HAU Main Gate on Sto. Rosario St.", tl: "Mag-abang sa labas ng HAU Main Gate sa Sto. Rosario St." },
                "holy-rosary": { en: "Board across Holy Rosary Parish Church plaza.", tl: "Sumakay sa tapat ng Holy Rosary Parish Church plaza." }
            },
            dropOffPoints: {
                "hau": { en: "Alight directly in front of Holy Angel University Main Gate.", tl: "Bumaba mismo sa tapat ng Holy Angel University Main Gate." },
                "holy-rosary": { en: "Alight at Holy Rosary Parish Church (Pisambang Maragul).", tl: "Bumaba sa Holy Rosary Parish Church (Pisambang Maragul)." },
                "astro-park": { en: "Alight at Checkpoint / Astro Park Balibago.", tl: "Bumaba sa Checkpoint / Astro Park Balibago." }
            },
            pathCoordinates: [[15.1642, 120.5878], [15.1541, 120.5925], [15.1346, 120.5878], [15.1332, 120.5901]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-LAVENDER-04", transportType: "Jeepney", colorName: "Lavender", colorHex: "#8E7CC3", textInk: "#FFFFFF",
            signboardLabel: "SM - C'POINT - HOLY - HI'WAY",
            destinationLabel: "SM - C'Point - Holy - Hi'way",
            stops: ["sm-clark", "astro-park", "marisol", "auf", "jenra-mall", "hau", "holy-rosary"],
            boardingPoints: {
                "sm-clark": { en: "Board at SM City Clark Transport Terminal (Lavender jeep lane).", tl: "Sumakay sa SM City Clark Transport Terminal (hanay ng Lavender jeep)." },
                "astro-park": { en: "Wait at Astro Park / Checkpoint loading shed.", tl: "Mag-abang sa waiting shed sa Astro Park / Checkpoint." },
                "auf": { en: "Board at AUF footbridge along MacArthur Highway.", tl: "Sumakay sa AUF footbridge sa MacArthur Highway." },
                "hau": { en: "Wait along Sto. Rosario St. in front of HAU.", tl: "Mag-abang sa Sto. Rosario St. sa tapat ng HAU." }
            },
            dropOffPoints: {
                "hau": { en: "Alight right at Holy Angel University Main Gate.", tl: "Bumaba mismo sa Holy Angel University Main Gate." },
                "holy-rosary": { en: "Alight beside Holy Rosary Parish Church.", tl: "Bumaba sa tabi ng Holy Rosary Parish Church." },
                "auf": { en: "Alight at AUF Pedestrian Overpass.", tl: "Bumaba sa AUF Pedestrian Overpass." },
                "sm-clark": { en: "Final drop-off at SM City Clark Terminal.", tl: "Bumaba sa SM City Clark Terminal." }
            },
            pathCoordinates: [[15.1674, 120.5802], [15.1642, 120.5878], [15.1541, 120.5925], [15.1456, 120.5948], [15.1361, 120.5912], [15.1332, 120.5901], [15.1346, 120.5878]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-STEEL-05", transportType: "Jeepney", colorName: "Steel", colorHex: "#5B7083", textInk: "#FFFFFF",
            signboardLabel: "CLARK - MAIN GATE - DAU",
            destinationLabel: "Clark - Main Gate - Dau",
            stops: ["sm-clark", "astro-park", "dau-terminal"],
            boardingPoints: {
                "sm-clark": { en: "Board at SM City Clark Main Gate terminal facing Dau.", tl: "Sumakay sa SM City Clark Main Gate terminal papuntang Dau." },
                "astro-park": { en: "Board on the northbound lane of MacArthur Hwy across Astro Park.", tl: "Sumakay sa northbound lane ng MacArthur Hwy sa tapat ng Astro Park." },
                "dau-terminal": { en: "Board outside Dau Bus Terminal entrance along MacArthur Hwy.", tl: "Sumakay sa labas ng Dau Bus Terminal sa MacArthur Hwy." }
            },
            dropOffPoints: {
                "dau-terminal": { en: "Alight at Dau Common Bus Terminal entrance.", tl: "Bumaba sa entrance ng Dau Common Bus Terminal." },
                "sm-clark": { en: "Alight at SM City Clark / Main Gate overpass.", tl: "Bumaba sa SM City Clark / Main Gate overpass." },
                "astro-park": { en: "Alight at Astro Park / Main Gate rotunda.", tl: "Bumaba sa Astro Park / Main Gate rotunda." }
            },
            pathCoordinates: [[15.1674, 120.5802], [15.1642, 120.5878], [15.1768, 120.5891]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-GREEN-06", transportType: "Jeepney", colorName: "Green", colorHex: "#1E7E3E", textInk: "#FFFFFF",
            signboardLabel: "MARISOL - PAMPANG",
            destinationLabel: "Marisol - Pampang",
            stops: ["marisol", "auf", "jenra-mall", "hau", "holy-rosary", "pampang-market"],
            boardingPoints: {
                "marisol": { en: "Board along Ninoy Aquino Ave / Marisol Village entrance.", tl: "Sumakay sa Ninoy Aquino Ave / entrance ng Marisol Village." },
                "auf": { en: "Wait along MacArthur Highway near AUF.", tl: "Mag-abang sa MacArthur Highway malapit sa AUF." },
                "hau": { en: "Board outside HAU / Sto. Entierro St.", tl: "Sumakay sa labas ng HAU / Sto. Entierro St." },
                "pampang-market": { en: "Board at Pampang Public Market jeepney stand.", tl: "Sumakay sa sakayan sa Pampang Public Market." }
            },
            dropOffPoints: {
                "hau": { en: "Alight at Holy Angel University / Sto. Entierro.", tl: "Bumaba sa Holy Angel University / Sto. Entierro." },
                "pampang-market": { en: "Final drop-off at Pampang Public Market.", tl: "Bumaba sa Pampang Public Market." },
                "jenra-mall": { en: "Alight near Jenra Mall / Plaridel St.", tl: "Bumaba malapit sa Jenra Mall / Plaridel St." }
            },
            pathCoordinates: [[15.1541, 120.5925], [15.1456, 120.5948], [15.1361, 120.5912], [15.1332, 120.5901], [15.1346, 120.5878], [15.1415, 120.5798]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-MAROON-07", transportType: "Jeepney", colorName: "Maroon", colorHex: "#80182C", textInk: "#FFFFFF",
            signboardLabel: "SAPANG BATO - ANGELES",
            destinationLabel: "Sapang Bato - Angeles",
            stops: ["friendship", "pampang-market"],
            boardingPoints: {
                "friendship": { en: "Board along Friendship Highway heading toward Angeles proper.", tl: "Sumakay sa Friendship Highway papuntang Angeles bayan." },
                "pampang-market": { en: "Board at Pampang Public Market Sapang Bato terminal.", tl: "Sumakay sa terminal ng Sapang Bato sa Pampang Public Market." }
            },
            dropOffPoints: {
                "pampang-market": { en: "Final terminal drop-off at Pampang Public Market.", tl: "Bumaba sa dulo ng biyahe sa Pampang Public Market." },
                "friendship": { en: "Alight along Friendship Highway / Korea Town.", tl: "Bumaba sa Friendship Highway / Korea Town." }
            },
            pathCoordinates: [[15.1618, 120.5562], [15.1510, 120.5680], [15.1415, 120.5798]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-BLUE-08", transportType: "Jeepney", colorName: "Blue", colorHex: "#1D5BBF", textInk: "#FFFFFF",
            signboardLabel: "PANDAN - PAMPANG",
            destinationLabel: "Pandan - Pampang",
            stops: ["marquee-mall", "city-hall", "jenra-mall", "pampang-market"],
            boardingPoints: {
                "marquee-mall": { en: "Board at Marquee Mall Jeepney Terminal (Blue route bay).", tl: "Sumakay sa Marquee Mall Jeepney Terminal (hanay ng Blue jeep)." },
                "city-hall": { en: "Wait outside Angeles City Hall waiting shed.", tl: "Mag-abang sa waiting shed sa labas ng Angeles City Hall." },
                "jenra-mall": { en: "Board along Sto. Entierro St. near Jenra Mall.", tl: "Sumakay sa Sto. Entierro St. malapit sa Jenra Mall." },
                "pampang-market": { en: "Board at Pampang Public Market Pandan terminal.", tl: "Sumakay sa Pandan terminal sa Pampang Public Market." }
            },
            dropOffPoints: {
                "jenra-mall": { en: "Alight near Jenra Mall / Sto. Entierro corner.", tl: "Bumaba malapit sa Jenra Mall / kanto ng Sto. Entierro." },
                "pampang-market": { en: "Alight at Pampang Public Market.", tl: "Bumaba sa Pampang Public Market." },
                "city-hall": { en: "Alight right in front of Angeles City Hall.", tl: "Bumaba mismo sa tapat ng Angeles City Hall." },
                "marquee-mall": { en: "Final drop-off at Marquee Mall Transport Terminal.", tl: "Bumaba sa Marquee Mall Transport Terminal." }
            },
            pathCoordinates: [[15.1614, 120.6095], [15.1585, 120.6088], [15.1361, 120.5912], [15.1415, 120.5798]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-ORANGE-09", transportType: "Jeepney", colorName: "Orange", colorHex: "#D95D1E", textInk: "#FFFFFF",
            signboardLabel: "SUNSET - NEPO",
            destinationLabel: "Sunset - Nepo",
            stops: ["friendship", "nepo-mart"],
            boardingPoints: {
                "friendship": { en: "Board near Sunset Estate / Friendship Highway junction.", tl: "Sumakay malapit sa Sunset Estate / kanto ng Friendship Highway." },
                "nepo-mart": { en: "Board at Nepo Mart terminal along Teresa Ave.", tl: "Sumakay sa Nepo Mart terminal sa Teresa Ave." }
            },
            dropOffPoints: {
                "nepo-mart": { en: "Alight at Nepo Mart / Nepo Quad entrance.", tl: "Bumaba sa entrance ng Nepo Mart / Nepo Quad." },
                "friendship": { en: "Alight near Sunset / Friendship Highway.", tl: "Bumaba malapit sa Sunset / Friendship Highway." }
            },
            pathCoordinates: [[15.1618, 120.5562], [15.1465, 120.5720], [15.1319, 120.5885]],
            verificationStatus: "Needs Review"
        },
        {
            routeId: "JEEP-YELLOW-10", transportType: "Jeepney", colorName: "Yellow", colorHex: "#EAB308", textInk: "#1A1A1A",
            signboardLabel: "VILLA - PAMPANG",
            destinationLabel: "Villa - Pampang",
            stops: ["sm-telabastagan", "villa-teresa", "hau", "holy-rosary", "jenra-mall", "pampang-market"],
            boardingPoints: {
                "sm-telabastagan": { en: "Board at SM City Telabastagan front highway bay.", tl: "Sumakay sa harap ng SM City Telabastagan highway bay." },
                "villa-teresa": { en: "Wait along Villa Teresa / L&S Subdivision main road.", tl: "Mag-abang sa main road ng Villa Teresa / L&S Subdivision." },
                "hau": { en: "Wait along Sto. Rosario St. across Holy Angel University.", tl: "Mag-abang sa Sto. Rosario St. sa tapat ng Holy Angel University." },
                "jenra-mall": { en: "Board along Rizal St. / Jenra Mall.", tl: "Sumakay sa Rizal St. / Jenra Mall." }
            },
            dropOffPoints: {
                "hau": { en: "Alight directly at Holy Angel University gate.", tl: "Bumaba mismo sa gate ng Holy Angel University." },
                "holy-rosary": { en: "Alight near Holy Rosary Parish Church.", tl: "Bumaba malapit sa Holy Rosary Parish Church." },
                "jenra-mall": { en: "Alight at Jenra Mall / Rizal St.", tl: "Bumaba sa Jenra Mall / Rizal St." },
                "pampang-market": { en: "Final drop-off at Pampang Public Market.", tl: "Bumaba sa Pampang Public Market." },
                "sm-telabastagan": { en: "Alight in front of SM City Telabastagan.", tl: "Bumaba sa harap ng SM City Telabastagan." }
            },
            pathCoordinates: [[15.1118, 120.6012], [15.1255, 120.5842], [15.1332, 120.5901], [15.1346, 120.5878], [15.1361, 120.5912], [15.1415, 120.5798]],
            verificationStatus: "Verified"
        },
        {
            routeId: "JEEP-PINK-11", transportType: "Jeepney", colorName: "Pink", colorHex: "#D6336C", textInk: "#FFFFFF",
            signboardLabel: "CAPAYA - ANGELES",
            destinationLabel: "Capaya - Angeles",
            stops: ["city-hall", "jenra-mall"],
            boardingPoints: {
                "city-hall": { en: "Board along Capaya / Magalang-Angeles road near City Hall / Citicenter.", tl: "Sumakay sa Capaya / Magalang-Angeles road malapit sa City Hall / Citicenter." },
                "jenra-mall": { en: "Board at Plaridel St. / Jenra Mall Capaya terminal.", tl: "Sumakay sa Capaya terminal sa Plaridel St. / Jenra Mall." }
            },
            dropOffPoints: {
                "jenra-mall": { en: "Alight at Plaridel St. / Jenra Mall downtown area.", tl: "Bumaba sa Plaridel St. / Jenra Mall bayan." },
                "city-hall": { en: "Alight near Angeles City Hall / Citicenter.", tl: "Bumaba malapit sa Angeles City Hall / Citicenter." }
            },
            pathCoordinates: [[15.1585, 120.6088], [15.1470, 120.5990], [15.1361, 120.5912]],
            verificationStatus: "Verified"
        },
        {
            routeId: "TRIC-TODA-12", transportType: "Tricycle", colorName: "TODA", colorHex: "#0F766E", textInk: "#FFFFFF",
            signboardLabel: "NEPO / HAU / JENRA TODA",
            destinationLabel: "Downtown Last-Mile Tricycle",
            stops: ["jenra-mall", "hau", "holy-rosary", "nepo-mart", "villa-teresa"],
            boardingPoints: {
                "jenra-mall": { en: "Walk to the licensed TODA tricycle queue beside Jenra Mall.", tl: "Maglakad sa pila ng TODA tricycle sa tabi ng Jenra Mall." },
                "hau": { en: "Hail a licensed tricycle outside HAU side gate.", tl: "Pumara ng tricycle sa labas ng side gate ng HAU." },
                "holy-rosary": { en: "Board at the TODA stand near Holy Rosary Church.", tl: "Sumakay sa TODA stand malapit sa Holy Rosary Church." },
                "nepo-mart": { en: "Board at Nepo Quad Tricycle Terminal beside 7-Eleven.", tl: "Sumakay sa Nepo Quad Tricycle Terminal sa tabi ng 7-Eleven." },
                "villa-teresa": { en: "Hail a TODA tricycle inside Villa Teresa / L&S Subdivision.", tl: "Pumara ng TODA tricycle sa loob ng Villa Teresa / L&S Subdivision." }
            },
            dropOffPoints: {
                "nepo-mart": { en: "Direct drop-off at Nepo Mart / Nepo Quad entrance.", tl: "Ibaba ka mismo sa entrance ng Nepo Mart / Nepo Quad." },
                "hau": { en: "Direct drop-off at Holy Angel University gate.", tl: "Ibaba ka mismo sa gate ng Holy Angel University." },
                "villa-teresa": { en: "Direct drop-off inside Villa Teresa / L&S Subdivision.", tl: "Ibaba ka mismo sa loob ng Villa Teresa / L&S Subdivision." },
                "jenra-mall": { en: "Drop-off at Jenra Mall / Miranda St.", tl: "Bumaba sa Jenra Mall / Miranda St." }
            },
            pathCoordinates: [[15.1361, 120.5912], [15.1346, 120.5878], [15.1332, 120.5901], [15.1319, 120.5885], [15.1255, 120.5842]],
            verificationStatus: "Verified"
        }
    ]
};

function getLandmarkById(id) {
    return SAKAY_KULIAT_DATA.landmarks.find(l => l.id === id);
}
