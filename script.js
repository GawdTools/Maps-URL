// 1. Select the form element using its ID
const form = document.getElementById('formInput');
const feedback = document.getElementById('formOutput');

function getArrayFields(formData, idField, idEntries) {
  const entries = formData.get(idEntries)
  var values = [];
  for (let i = 0; i <= entries; i++) {
    var value = formData.get(idField+'-'+i);
    console.log(`${idField} [${i}/${entries}]:`, value);
    if (value) {
      values.push(value);
    }
  }
  return values;
}

function generateURL(url, args) {
  if (args) {
    return url + '?' +
      Array.from(args, ([key, value]) => `${key}=${value}`).join('&');
  }
  return url;
}

function generateURL(url, ...args) {
  if (args) {
    return url + '?' + args.join('&');
  }
  return url

function generateURL(travelmode, origin, ...destinations) {
  var url = 'http://maps.google.com/maps?';
  var destination = destinations.join(' to:');
  return `http://maps.google.com/maps?travelmode=${travelmode}&saddr=${origin}&daddr=${destination}`;
}

function mapsURL(travelmode, origin, ...destinations) {
  var url = 'http://maps.google.com/maps?';
  const args = new Map([
    ['travelmode', travelmode],
    ['origin', origin],
    ['destination', destinations.join(' to:')]
  ]);
  generateURL(url, args);
  generateURL(
    'http://maps.google.com/maps',
    new Map([
      ['travelmode', travelmode],
      ['origin', origin],
      ['destination', destinations.join(' to:')])
  );
  var destination = destinations.join(' to:');
  return `http://maps.google.com/maps?travelmode=${travelmode}&saddr=${origin}&daddr=${destination}`;
}

// 2. Attach a submit event listener to the form
form.addEventListener('submit', function(event) {
  // Prevent the default browser page reload on submit
  event.preventDefault();

  // 3. Automatically extract form fields via the FormData object
  const formData = new FormData(form);

  // Read individual values using the 'name' attribute from your HTML
  const travelmode = formData.get('travelmode');
  const origin = formData.get('origin');

  console.log('Travel Mode:', travelmode);
  console.log('Origin:', origin);


  const destinations = getDestinations(formData);

  console.log('Destinations:', destinations);


  const mapsURL = generateURL(
    'http://maps.google.com/maps',
    `travelmode=${travelmode}`,
    `origin=${origin}`,
    `destination=${destinations.join(' to:')}`
  );

  console.log('URL:', mapsURL);


  var destinations.join(' to:');
  var daddr = [];
  for (let i = 0; i <= destinations; i++) {
    var addr = formData.get('dest-'+i);
    console.log('Destination ['+i+']:', addr);
    if (addr) {
      dest.push(addr);
    }
  }

  console.log('Destination:', daddr);

  


  // 4. Basic Client-Side Validation check
  if (usernameValue.trim().length < 3) {
      feedback.style.color = 'red';
      feedback.textContent = 'Username must be at least 3 characters long.';
      return; // Stops the function execution
  }

  // 5. Use the data (e.g., Log it, or send it to a backend using fetch())
  console.log('Start:', saddr);
  console.log('Destination:', daddr);

  feedback.style.color = 'green';
  feedback.textContent = `Success! Welcome, ${usernameValue}.`;

  function printOutput(formData) {
    mapsURL = document.getElementById('maps-url');
  }

  // Optional: Reset form inputs back to blank fields
  form.reset();
});
