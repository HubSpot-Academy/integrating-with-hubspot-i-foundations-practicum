# Integrating With HubSpot I: Foundations Practicum

A Node.js and Express application that creates, retrieves, and displays custom object records in a HubSpot developer test account. The application uses Pug templates and the HubSpot CRM API.

**Author:** kirtikumar vasani

**HubSpot custom objects:** https://app.hubspot.com/contacts/52303273/objects/2-75526876/views/all/list

## Features

- Displays Plants detail stored in a HubSpot custom object
- Provides a form to add new custom object records
- Creates records through the HubSpot CRM API
- Uses environment variables to keep private credentials out of source control

## Technologies

- Node.js
- Express
- Pug
- Axios
- dotenv

## Prerequisites

- Node.js and npm
- A HubSpot developer test account
- A private app with permission to read and write the custom object
- A custom object type with the following properties:
  - `name` — text
  - `bio` — text
  - `power_level` — number

## Setup

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd kirtikumar-vasani-iwh-i-practicum
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   HUBSPOT_PRIVATE_APP_ACCESS=your_private_app_access_token
   CUSTOM_OBJECT_TYPE_ID=your_custom_object_type_id
   ```

   The custom object type ID should match the object ID used in your HubSpot test account.

4. Start the application:

   ```bash
   node index.js
   ```

5. Open http://localhost:3000 in your browser.

## Routes

| Method | Route | Description |
|---|---|---|
| `GET` | `/` | Retrieves and displays custom object records |
| `GET` | `/update-cobj` | Displays the create-record form |
| `POST` | `/update-cobj` | Creates a new custom object record and redirects to the homepage |

## Security

Do not add your HubSpot private app access token to the repository or commit it to version control. The `.env` file is excluded by `.gitignore`.
