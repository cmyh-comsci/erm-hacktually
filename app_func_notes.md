## SakayKuliat ##
+=+ A Commuter-Friendly Navigation App for Angeles City +=+

+=+ How the route recommendation should work +=+
1. User enters origin and destination
2. System searches available route information
    Stops, routes, transport modes, connections
3. System identifies possible connections
    Direct journey or multiple transport modes
4. Recommended Journey
    Board -> Ride -> ransfer -> Get off -> Walk

# Information #             # Example Field #
Route Identifier            routeId
Transport Mode              transportType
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
localStroage                Save User preferences or recent searches
Leaflet + OpenStreetMap     Optional interactive map
