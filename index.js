require("dotenv").config();
const express = require("express");
const axios = require("axios");
const app = express();

app.set("view engine", "pug");
app.use(express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS_KEY;

// Bread custom object
const BREAD_URL = "https://api.hubapi.com/crm/v3/objects/2-75715489";
const headers = {
  Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
  "Content-Type": "application/json",
};
const BREAD_PROPERTIES = "name,difficulty,time,prep_and_rest_time";
const isRecordId = (id) => /^\d+$/.test(id);

// TODO: ROUTE 1 - Create a new app.get route for the homepage to call your custom object data. Pass this data along to the front-end and create a new pug template in the views folder.

// * Code for Route 1 goes here

app.get("/", async (req, res) => {
  // Custom properties are only returned when they are requested by name.
  const params = {
    properties: BREAD_PROPERTIES,
    limit: 100,
  };
  try {
    const resp = await axios.get(BREAD_URL, { headers, params });
    const data = resp.data.results;
    res.render("homepage", {
      title: "Breads | Integrating With HubSpot I Practicum",
      data,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Unable to load breads from HubSpot.");
  }
});

// TODO: ROUTE 2 - Create a new app.get route for the form to create or update new custom object data. Send this data along in the next route.

// * Code for Route 2 goes here

app.get("/update-cobj", async (req, res) => {
  const title =
    "Update Custom Object Form | Integrating With HubSpot I Practicum";
  const { id } = req.query;

  // No id means the form is for a new bread.
  if (!id) return res.render("updates", { title });
  if (!isRecordId(id)) return res.status(400).send("Invalid bread ID.");

  try {
    const params = { properties: BREAD_PROPERTIES };
    const resp = await axios.get(`${BREAD_URL}/${id}`, { headers, params });
    res.render("updates", { title, bread: resp.data });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Unable to load the bread from HubSpot.");
  }
});

// TODO: ROUTE 3 - Create a new app.post route for the custom objects form to create or update your custom object data. Once executed, redirect the user to the homepage.

// * Code for Route 3 goes here

app.post("/update-cobj", async (req, res) => {
  const { id, name, difficulty, time, prep_and_rest_time } = req.body;
  if (id && !isRecordId(id)) return res.status(400).send("Invalid bread ID.");

  const bread = {
    properties: { name, difficulty, time, prep_and_rest_time },
  };
  try {
    if (id) {
      await axios.patch(`${BREAD_URL}/${id}`, bread, { headers });
    } else {
      await axios.post(BREAD_URL, bread, { headers });
    }
    res.redirect("/");
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Unable to save the bread in HubSpot.");
  }
});

/** 
* * This is sample code to give you a reference for how you should structure your calls. 

* * App.get sample
app.get('/contacts', async (req, res) => {
    const contacts = 'https://api.hubspot.com/crm/v3/objects/contacts';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }
    try {
        const resp = await axios.get(contacts, { headers });
        const data = resp.data.results;
        res.render('contacts', { title: 'Contacts | HubSpot APIs', data });      
    } catch (error) {
        console.error(error);
    }
});

* * App.post sample
app.post('/update', async (req, res) => {
    const update = {
        properties: {
            "favorite_book": req.body.newVal
        }
    }

    const email = req.query.email;
    const updateContact = `https://api.hubapi.com/crm/v3/objects/contacts/${email}?idProperty=email`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try { 
        await axios.patch(updateContact, update, { headers } );
        res.redirect('back');
    } catch(err) {
        console.error(err);
    }

});
*/

// * Localhost
app.listen(3000, () => console.log("Listening on http://localhost:3000"));
