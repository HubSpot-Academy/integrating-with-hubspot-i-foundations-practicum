require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Token and object type live in .env, never in the repo
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;
const OBJECT_TYPE = process.env.CUSTOM_OBJECT_TYPE; // 2-55692371 (Movies)
const PROPERTIES = ['name', 'imdb_rating', 'release_date'];

const baseUrl = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;
const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// Homepage: list custom object records in a table
app.get('/', async (req, res) => {
    try {
        // Page through all records, 100 at a time
        let records = [];
        let after;
        do {
            const resp = await axios.get(baseUrl, {
                headers,
                params: { properties: PROPERTIES.join(','), limit: 100, after }
            });
            records = records.concat(resp.data.results);
            after = resp.data.paging ? resp.data.paging.next.after : undefined;
        } while (after);
        res.render('homepage', {
            title: 'Movies | Integrating With HubSpot I Practicum',
            records
        });
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Error retrieving records');
    }
});

// Form for creating a new record
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

// Create the record, then return to the homepage
app.post('/update-cobj', async (req, res) => {
    const { name, imdb_rating, release_date } = req.body;
    try {
        await axios.post(baseUrl, { properties: { name, imdb_rating, release_date } }, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Error creating record');
    }
});

app.listen(3000, () => console.log('Listening on http://localhost:3000'));
