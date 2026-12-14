## SakayKuliat ##
+=+ A Commuter-Friendly Navigation App for Angeles City +=+
Domain Name (if applicable): 
www.sakaykuliat.ph
www.sakayangeles.ph

+=+ How the route recommendation should work +=+
1. User enters origin and destination
2. System searches available route information
    Jeepney routes, ordered stops, and connections
3. System identifies possible connections
    Direct jeepney journey or one-transfer connection
4. Recommended Journey
    Board -> Ride -> Transfer (if needed) -> Get off -> Walk

# Information #             # Example Field #
Route Identifier            routeId
Transport Mode              transportType (Jeepney only)
Route Destination           destinationLabel
Stops                       stops
Boarding locations          boardingPoints
Drop-off locations          dropOffPoints
Verification Status         verificationStatus

# Technology #              # Purpose #
HTML5                       Application Structure
CSS3                        Interface and responsive design
JavaScript                  Route matching and application logic
Local JSON data             Initial transportation route dataset
localStorage                Save User preferences or recent searches
Leaflet + OpenStreetMap     Interactive map of listed stop coordinates

==================================================================
# Summary of Routes and Jeepney Colors #
Priary JSON skeleton for jeepney routing

[
    {
        "Color": "Beige",
        "Route": "Main Gate - Friendship/Korea Town"
    },
    {
        "Color": "Grey",
        "Route": "Check Point - Balibago - Highway"
    },
    {
        "Color": "White",
        "Route": "Check Point - Hensonville - Holy Rosary Church"
    },
    {
        "Color": "Lavender",
        "Route": "SM - C'Point - Holy - Hi'way"
    },
    {
        "Color": "Steel",
        "Route": "Clark - Main Gate - Dau"
    },
    {
        "Color": "Green",
        "Route": "Marisol - Pampang"
    },
    {
        "Color": "Maroon",
        "Route": "Sapang Bato - Angeles"
    },
    {
        "Color": "Blue",
        "Route": "Pandan - Pampang"
    },
    {
        "Color": "Orange",
        "Route": "Sunset - Nepo"
    },
    {
        "Color": "Yellow",
        "Route": "Villa - Pampang"
    },
    {
        "Color": "Pink",
        "Route": "Capaya - Angeles"
    }
]

======================================================
# Main Design Language #
GOAL:
- mobile-first layout
- simple and obvious
- easy to understand
- segmented with the main info

* Design Variables in CSS3 *
sakay_kuliat.css

<!-- Main  -->
--surface-and-bg: hsl(40 25%, 96%);
--route-card-colors: hsl(0, 0%, 100%);
--border-color: hsl(220, 15%, 18%);
--main-font: 'Atkinson Hyperlegible','DM Sans', sans-serif;

<!-- AC Color Scheme -->
--angeles-blue: #0038A8;   /* Economic potential (Philippine Royal Blue) */
--angeles-red: #CE1126;    /* Struggle for freedom & martyrdom (Philippine Crimson Red) */
--angeles-gold: #FCD116;   /* Golden Antipulu leaf - greatness & honor */
--angeles-green: #008542;  /* Fertility of agricultural lands */
--angeles-white: #FFFFFF;  /* Purity of intention & nobility of purpose */0
--angeles-black: #1A1A1A;  /* Seal border & text */

<!-- Main Colors of Jeep -->
--jeep-beige: #D8B480;     /* Main Gate - Friendship / Korea Town */
--jeep-grey: #6E767D;      /* Check Point - Balibago - Highway */
--jeep-white: #F4F4F0;     /* Check Point - Hensonville - Holy Rosary Church */
--jeep-lavender: #8E7CC3;  /* SM - C'Point - Holy - Hi'way */
--jeep-steel: #5B7083;     /* Clark - Main Gate - Dau */
--jeep-green: #1E7E3E;     /* Marisol - Pampang */
--jeep-maroon: #80182C;    /* Sapang Bato - Angeles */
--jeep-blue: #1D5BBF;      /* Pandan - Pampang */
--jeep-orange: #D95D1E;    /* Sunset - Nepo */
--jeep-yellow: #EAB308;    /* Villa - Pampang */
--jeep-pink: #D6336C;      /* Capaya - Angeles */



## Route-data verification note

The route records currently contain no source citations or verification dates. They are therefore marked `Needs Review` in the app. Add a credible source, date checked, and reviewer details to each route record before changing its status to `Verified`. The stop sequence is treated as directional by the route engine; reverse-direction service is not assumed.
