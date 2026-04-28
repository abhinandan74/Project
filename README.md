# Email Slicer Full-Stack Project

A beginner-friendly full-stack project using React for the frontend and Node.js + Express for the backend.

## Features
- Input field for email address
- Submit button to slice email
- Displays username and domain separately
- Validates email structure (requires `@`)
- Stores the last 5 sliced emails in browser local storage
- Uses `fetch` to call the backend API

## Run the backend
1. Open a terminal in `Proj1`
2. Run `npm install`
3. Run `npm start`

## Run the frontend
1. Open a terminal in `Proj1/client`
2. Run `npm install`
3. Run `npm run dev`

## API Endpoint
- `POST /slice-email`
- Request body: `{ "email": "abc@gmail.com" }`
- Response body: `{ "username": "abc", "domain": "gmail.com" }`
