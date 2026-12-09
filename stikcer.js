/* Date, Time + Location with Map Modal */
(function () {
  'use strict';

  function init() {
    var track = document.querySelector('.dt-track');
    if (!track) return;

    var group = track.querySelector('.dt-group');
    if (!group) return;

    // Clone for seamless scroll
    var copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);

    var btn = document.querySelector('.dt-btn');
    var btnText = document.querySelector('.dt-btn-text');
    var place = 'Press My Location';
    var map = null;
    var marker = null;

    function fill(selector, text) {
      var nodes = track.querySelectorAll(selector);
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].textContent = text;
      }
    }

    function render() {
      var now = new Date();
      fill('.dt-date', now.toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      }));
      fill('.dt-time', now.toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short'
      }));
      fill('.dt-place', place);
    }

    function setPlace(text) {
      place = text;
      render();
    }

    function finish(label) {
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('is-loading');
      }
      if (btnText) btnText.textContent = label || 'My Location';
    }

    function showMap(lat, lon, name) {
      // Update modal title
      document.getElementById('modalLocationName').textContent = name || 'Your Location';

      // Update Google Maps link
      document.getElementById('openInMaps').href = 'https://www.google.com/maps?q=' + lat + ',' + lon;

      // Show Bootstrap modal
      var modal = new bootstrap.Modal(document.getElementById('locationModal'));
      modal.show();

      // Initialize or update map after modal is shown
      setTimeout(function () {
        if (!map) {
          map = L.map('map').setView([lat, lon], 15);

          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap'
          }).addTo(map);

          marker = L.marker([lat, lon]).addTo(map);
        } else {
          map.setView([lat, lon], 15);
          marker.setLatLng([lat, lon]);
        }

        // Fix map size after modal animation
        map.invalidateSize();
      }, 400);
    }

    function getLocation() {
      if (!btn) return;

      btn.disabled = true;
      btn.classList.add('is-loading');
      if (btnText) btnText.textContent = 'Locating...';
      setPlace('Finding your location...');

      if (!navigator.geolocation) {
        setPlace('Geolocation not supported');
        finish('Try Again');
        return;
      }

      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var lat = pos.coords.latitude;
          var lon = pos.coords.longitude;

          // Try to get place name
          fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=en')
            .then(function (res) { return res.json(); })
            .then(function (data) {
              var parts = [];
              if (data.city || data.locality) parts.push(data.city || data.locality);
              if (data.principalSubdivision) parts.push(data.principalSubdivision);
              if (data.countryName) parts.push(data.countryName);

              var name = parts.length ? parts.join(', ') : lat.toFixed(5) + ', ' + lon.toFixed(5);
              setPlace('You are in ' + name);
              showMap(lat, lon, name);
              finish('Update Location');
            })
            .catch(function () {
              var name = lat.toFixed(5) + ', ' + lon.toFixed(5);
              setPlace('Your location: ' + name);
              showMap(lat, lon, 'Your Location');
              finish('Update Location');
            });
        },
        function (err) {
          var msg = 'Could not get location';
          if (err.code === 1) msg = 'Location permission denied';
          else if (err.code === 2) msg = 'Position unavailable';
          else if (err.code === 3) msg = 'Request timed out';

          setPlace(msg);
          finish('Try Again');
          alert(msg);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
    }

    // Button click
    if (btn) {
      btn.addEventListener('click', getLocation);
    }

    // Start clock
    render();
    setInterval(render, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();