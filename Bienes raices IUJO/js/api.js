function iniciarMap(){
    var coord = {lat:10.51078 ,lng: -66.93713};
    var map = new google.maps.Map(document.getElementById('map'),{
      zoom: 19,
      center: coord
    });
    var marker = new google.maps.Marker({
      position: coord,
      map: map
    });
}