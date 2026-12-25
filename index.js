require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.HUBSPOT_PRIVATE_APP_ACCESS;
const CUSTOM_OBJECT_TYPE_ID = process.env.CUSTOM_OBJECT_TYPE_ID;

// The custom properties on my "Plants detail" custom object
const CUSTOM_PROPERTIES = ['plant_name', 'leaf_color', 'type'];

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// TODO: ROUTE 1 - Create a new app.get route for the homepage to call your custom object data. Pass this data along to the front-end and create a new pug template in the views folder.
app.get('/', async (req, res) => {
    const url = `https://api.hubspot.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE_ID}`;
    try {
        const resp = await axios.get(url, {
            headers,
            params: {
                properties: CUSTOM_PROPERTIES.join(','),
                limit: 100
            }
        });
        const data = resp.data.results;
        res.render('homepage', { title: 'Plants details | Integrating With HubSpot I Practicum', data });
    } catch (error) {
        console.error('Error retrieving custom object records:', error.response ? error.response.data : error.message);
        res.render('homepage', {
            title: 'Plants details | Integrating With HubSpot I Practicum',
            data: [],
            error: 'Unable to retrieve records from HubSpot. Check your access token and custom object ID in the .env file.'
        });
    }
});

// TODO: ROUTE 2 - Create a new app.get route for the form to create or update new custom object data. Send this data along in the next route.
app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

// TODO: ROUTE 3 - Create a new app.post route for the custom objects form to create or update your custom object data. Once executed, redirect the user to the homepage.
app.post('/update-cobj', async (req, res) => {
    const newRecord = {
        properties: {
            plant_name: req.body.plant_name,
            leaf_color: req.body.leaf_color,
            type: req.body.type
        }
    };

    const url = `https://api.hubspot.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE_ID}`;

    try {
        await axios.post(url, newRecord, { headers });
        res.redirect('/');
    } catch (error) {
        console.error('Error creating custom object record:', error.response ? error.response.data : error.message);
        res.redirect('/update-cobj');
    }
});

// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));
