# Mobile Store — beginner MERN project

## 1. Introduction and objectives

Mobile Store is a small online smartphone shop made with React (Vite), Express,
and MongoDB. Customers can find products, inspect their details, keep a cart for
the current browser session, submit a sample order, and see order history.
An academic-demo Admin page manages products and order status. The backend
provides CRUD APIs for users, mobiles, and orders.

The project is intentionally not a production shop: it has no login or payment
gateway. Do not enter real customer information. Product and order records are
stored in MongoDB; the cart is stored in browser `sessionStorage`.

## 2. Software requirements and installation checks

Install Node.js 20 or newer (npm is included), Git, and MongoDB Community
Server (or create a MongoDB Atlas database). Open PowerShell in this project
folder and check:

```powershell
node -v
npm -v
git --version
```

If PowerShell reports that `npm.ps1` scripts are disabled, use `npm.cmd -v`
and the `npm.cmd` commands below (they run the same npm CLI).

For a local MongoDB installation, start the MongoDB service before starting the
API. The sample connection string uses `127.0.0.1:27017`.

## 3. Complete folder structure

```text
mobile-store/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── api.js
│       ├── App.jsx
│       ├── main.jsx
│       ├── style.css
│       ├── components/
│       │   ├── Header.jsx
│       │   ├── Footer.jsx
│       │   ├── Navbar.jsx
│       │   ├── MobileCard.jsx
│       │   └── CartItem.jsx
│       └── pages/
│           ├── Home.jsx
│           ├── About.jsx
│           ├── Contact.jsx
│           ├── Mobiles.jsx
│           ├── MobileDetails.jsx
│           ├── Cart.jsx
│           ├── Checkout.jsx
│           ├── Orders.jsx
│           └── Admin.jsx
├── server/
│   ├── .env                 # Local-only settings; excluded from Git
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Mobile.js
│   │   └── Order.js
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── mobileController.js
│   │   └── orderController.js
│   └── routers/
│       ├── userRoutes.js
│       ├── mobileRoutes.js
│       └── orderRoutes.js
├── .gitignore
└── README.md
```

## 4. Backend — build and start first

`server/.env` is already set up for local MongoDB:

```env
PORT=2020
MONGO_URI=mongodb://127.0.0.1:27017/mobile_store
```

From the project directory, install and start the API:

```powershell
cd server
npm.cmd install
npm.cmd run dev
```

The API waits for MongoDB to connect before it listens on port 2020. A failed
database connection is printed and stops the server. `npm.cmd start` runs without
nodemon. The CORS and JSON middleware are registered before the route files.
If startup reports that port 2020 is already in use, stop the other API process
or set `PORT` in `server/.env` to an available port and update the client's
`VITE_API_URL` to match.

### MongoDB Atlas option

Create a database user and network access rule in Atlas, then use its
application connection string. Replace the local value in `server/.env`:

```env
MONGO_URI=mongodb+srv://<db-user>:<db-password>@<cluster-host>/mobile_store?retryWrites=true&w=majority
```

Replace the placeholders with your own Atlas values; do not paste a real
password into README, source code, screenshots, or Git. `.env` is ignored by
Git. Restart the backend after changing the value.

### Server file explanations (viva)

- `server/server.js` — Loads environment settings, adds CORS/JSON middleware, mounts APIs, and connects to MongoDB before listening.
  Say: “Express handles HTTP requests; Mongoose must connect successfully before the API starts.”
- `server/models/User.js` — Defines required customer name, unique email, 10-digit phone validation, and address.
  Say: “A Mongoose schema describes and validates the shape of each user document.”
- `server/models/Mobile.js` — Defines catalogue fields, numeric price/stock rules, and a creation date.
  Say: “The Mobile model stores products as MongoDB documents.”
- `server/models/Order.js` — Defines customer information, item snapshots, total, and the allowed order statuses.
  Say: “An order keeps the selected mobile IDs and the price/model at the time of purchase.”
- `server/controllers/userController.js` — Implements customer CRUD and reports invalid IDs, missing users, and duplicate emails.
  Say: “The controller contains request-handling logic and returns an appropriate HTTP status.”
- `server/controllers/mobileController.js` — Implements mobile CRUD and brand, category, and price filters.
  Say: “The list endpoint builds a MongoDB query from optional URL query parameters.”
- `server/controllers/orderController.js` — Implements order CRUD, verifies stock and mobile IDs, and calculates totals from database prices.
  Say: “The server checks order data instead of trusting the price sent by a browser.”
- `server/routers/userRoutes.js` — Maps the five user HTTP methods to their controller functions.
  Say: “A router keeps the URL and HTTP-method mapping separate from the controller.”
- `server/routers/mobileRoutes.js` — Maps mobile CRUD URLs to mobile controller functions.
  Say: “The router exposes `/api/mobiles` and its ID-based endpoints.”
- `server/routers/orderRoutes.js` — Maps order CRUD URLs to order controller functions.
  Say: “The order router is mounted under `/api/orders`.”
- `server/package.json` — Lists server dependencies and the `start`/`dev` scripts.
  Say: “npm reads this file to install packages and run the Express server.”
- `server/.env` — Holds the local port and MongoDB URL outside application source.
  Say: “dotenv reads settings from this file, and Git ignores it so local credentials are not committed.”

## 5. Frontend — run in a second terminal

Keep the backend running. Open another PowerShell window at the project folder:

```powershell
cd client
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`. To override the API address, create
`client/.env.local` with `VITE_API_URL=http://localhost:2020`, then restart Vite.

### Client file explanations (viva)

- `client/index.html` — Provides the browser document and the React root element.
  Say: “Vite loads the React entry point into the element whose ID is `root`.”
- `client/vite.config.js` — Enables the React plugin and fixes the development port at 5173.
  Say: “Vite serves and builds the React application.”
- `client/package.json` — Lists React, Vite, router dependencies and frontend scripts; `package-lock.json` records exact installed versions.
  Say: “The manifest describes dependencies, and the lock file makes installs reproducible.”
- `client/src/main.jsx` — Starts React, enables browser routing, and loads the stylesheet.
  Say: “`createRoot` renders the app, and `BrowserRouter` makes client-side routes work.”
- `client/src/api.js` — Shares the backend base URL and a JSON fetch helper that reports HTTP errors.
  Say: “The helper sends JSON and throws a useful message when an API request fails.”
- `client/src/App.jsx` — Defines routes and shared cart state, saves it in sessionStorage, and passes cart actions to pages.
  Say: “State in the parent is shared with child components through props.”
- `client/src/style.css` — Styles the layout, product cards, forms, and small-screen navigation using Flexbox, Grid, rem units, and a 600px media query.
  Say: “The media query changes the layout on narrow screens.”
- `client/src/components/Header.jsx` — Displays the store name and the navigation bar.
  Say: “The header is reusable and receives the current cart count.”
- `client/src/components/Navbar.jsx` — Creates navigation links with React Router and displays the cart count.
  Say: “`NavLink` changes pages without a full browser reload.”
- `client/src/components/Footer.jsx` — Shows a shared footer at the bottom of every route.
  Say: “A reusable component prevents us from repeating the same footer markup.”
- `client/src/components/MobileCard.jsx` — Displays one product from props with details and add-to-cart actions.
  Say: “The parent provides the mobile and callback; the button calls that callback.”
- `client/src/components/CartItem.jsx` — Displays one cart row and quantity/remove controls.
  Say: “Button events ask the parent to update cart state.”
- `client/src/pages/Home.jsx` — Shows featured MongoDB mobiles, search, brand links, and a separate Fake Store sample fetch.
  Say: “`useEffect` fetches data after rendering, and loading/error state informs the user.”
- `client/src/pages/About.jsx` — Explains the project and its educational purpose.
  Say: “A page is a React component selected by the router.”
- `client/src/pages/Contact.jsx` — Validates a contact form and displays a demo confirmation.
  Say: “The form prevents a page reload and uses browser validation before showing success.”
- `client/src/pages/Mobiles.jsx` — Fetches MongoDB products and filters by text, brand, or maximum price.
  Say: “JavaScript `filter` selects matching products before `map` renders their cards.”
- `client/src/pages/MobileDetails.jsx` — Fetches and displays one mobile using its route ID.
  Say: “`useParams` reads the ID from the URL and `useEffect` loads that record.”
- `client/src/pages/Cart.jsx` — Lists cart products and calculates the current total.
  Say: “The cart page receives state and callbacks from the top-level app.”
- `client/src/pages/Checkout.jsx` — Validates customer details, posts an order, and clears the cart after success.
  Say: “The frontend sends mobile IDs and quantities; the backend calculates trusted prices.”
- `client/src/pages/Orders.jsx` — Fetches orders and displays their items, totals, and status.
  Say: “React renders each order in a list using its MongoDB ID as the key.”
- `client/src/pages/Admin.jsx` — Adds, edits, and deletes mobiles and updates order status through API calls.
  Say: “The Admin page demonstrates CRUD; it is intentionally open for this classroom demo.”
- `client/package.json` — Lists React, Vite, router dependencies and frontend scripts.
  Say: “`npm run dev` starts the Vite server and `npm run build` checks a production build.”
- `.gitignore` — Excludes dependencies, generated builds, local environment files, and editor/OS files.
  Say: “Git does not track generated files or local environment secrets.”

## 6. API reference and HTTP status codes

Base URL: `http://localhost:2020`. No GET request needs or should include a body.

| Method | URL | Purpose |
|---|---|---|
| GET | `/` | API health message |
| GET | `/about` | About message |
| GET | `/api` | API route index |
| POST, GET | `/api/users` | Create/list users |
| GET, PUT, DELETE | `/api/users/:id` | Read/update/delete a user |
| POST, GET | `/api/mobiles` | Create/list mobiles |
| GET, PUT, DELETE | `/api/mobiles/:id` | Read/update/delete a mobile |
| POST, GET | `/api/orders` | Create/list orders |
| GET, PUT, DELETE | `/api/orders/:id` | Read/update/delete an order |

Mobile query examples:

```text
GET /api/mobiles?brand=Samsung
GET /api/mobiles?category=Smartphone
GET /api/mobiles?minPrice=10000&maxPrice=50000
```

- `200` — Successful read, update, or delete.
- `201` — Record created.
- `400` — Invalid body, validation failure, or malformed MongoDB ID.
- `404` — A valid ID does not match a record.
- `409` — A user email already exists.
- `500` — Unexpected server/database error.

## 7. Seed products and test the application

The store starts with an empty catalogue; it does not pretend an in-memory array
is a database. Open **Admin** and add a phone, or use Postman:

```json
{
  "brand": "Samsung",
  "model": "Galaxy A55",
  "price": 39999,
  "ram": "8 GB",
  "storage": "128 GB",
  "color": "Navy",
  "image": "https://placehold.co/600x420?text=Galaxy+A55",
  "description": "A sample smartphone for the project.",
  "stock": 5,
  "category": "Smartphone"
}
```

Test in this order:

1. Check `GET http://localhost:2020/` returns the API health JSON.
2. Add a mobile using Admin or the JSON above; check `GET /api/mobiles`.
3. Use search, brand/price filters, product details, and Add to cart.
4. Change quantity, remove an item, and refresh the browser tab to check the session cart.
5. Submit Checkout with a 10-digit phone number and a 6-digit pincode.
6. Confirm the new record appears in Orders and Admin. Change its status in Admin.
7. Add, edit, and delete a product in Admin; confirm the catalogue changes.
8. Submit Contact with valid values and check its success message.
9. Stop MongoDB or the API temporarily and confirm the storefront shows an error rather than fake catalogue data.

The sample product section on Home uses `fetch`, `useEffect`, loading/error
state, and a search field is provided for the MongoDB product collection.
Actual shop mobiles always come from MongoDB. Sample external API data is only
shown separately as a fetch exercise.

### Postman CRUD practice and screenshots

Set Postman body type to **raw → JSON** for POST/PUT. Use the same base URL for
all requests. Save the IDs returned by POST to use in the following steps.

**Users — five requests**

1. `POST /api/users` with `{"name":"Asha Patel","email":"asha@example.com","phone":"9876543210","address":"Ahmedabad"}` → expect `201`.
2. `GET /api/users` → `200`.
3. `GET /api/users/<USER_ID_FROM_POST>` → `200`.
4. `PUT /api/users/<USER_ID_FROM_POST>` with `{"name":"Asha P.","email":"asha@example.com","phone":"9876543210","address":"Gujarat"}` → `200`.
5. `DELETE /api/users/<USER_ID_FROM_POST>` → `200`.

**Mobiles — five requests**

1. `POST /api/mobiles` with the sample Samsung JSON above → `201`.
2. `GET /api/mobiles` (or use the brand/category/price query examples) → `200`.
3. `GET /api/mobiles/<MOBILE_ID_FROM_POST>` → `200`.
4. `PUT /api/mobiles/<MOBILE_ID_FROM_POST>` with `{"price":37999,"stock":4}` → `200`.
5. `DELETE /api/mobiles/<MOBILE_ID_FROM_POST>` → `200`.

**Orders — five requests**

Create an order before deleting its mobile. Set `<MOBILE_ID>` to the ID of an
existing mobile with available stock:

1. `POST /api/orders` with `{"customerName":"Asha Patel","email":"asha@example.com","phone":"9876543210","address":"Ahmedabad, Gujarat, 380001","items":[{"mobileId":"<MOBILE_ID>","quantity":1}]}` → `201`.
2. `GET /api/orders` → `200`.
3. `GET /api/orders/<ORDER_ID_FROM_POST>` → `200`.
4. `PUT /api/orders/<ORDER_ID_FROM_POST>` with `{"orderStatus":"Confirmed"}` → `200`.
5. `DELETE /api/orders/<ORDER_ID_FROM_POST>` → `200`.

**Error checks**

- `GET /api/mobiles/not-a-mongodb-id` → `400`.
- `GET /api/mobiles/000000000000000000000000` → `404` (valid ID shape, absent record).
- `POST /api/users` with `{}` → `400`.
- POST a second user with an already-used email → `409`.
- `POST /api/orders` with `{"items":[]}` → `400`.
- Never add a request body to any GET request.

For evidence, take a screenshot of each Postman request with the method/URL,
request JSON where applicable, response status, and response body visible. Mask
email addresses, Atlas credentials, and other personal data before submission.

## 8. Git practical (about eight clear commits)

Run these commands from the project root. Add your own GitHub repository URL at
the remote step. `.env` is ignored intentionally.

```powershell
git init
git branch -M main

git add .gitignore README.md
git commit -m "docs: add project setup and practical guide"

git add server/models
git commit -m "feat: add MongoDB data models"

git add server/controllers
git commit -m "feat: implement CRUD controllers"

git add server/routers server/server.js server/package.json
git commit -m "feat: connect Express API routes"

git add client/index.html client/package.json client/vite.config.js client/src/api.js client/src/main.jsx client/src/App.jsx client/src/components client/src/style.css
git commit -m "feat: create React app shell and shared components"

git add client/src/pages/Home.jsx client/src/pages/About.jsx client/src/pages/Mobiles.jsx client/src/pages/MobileDetails.jsx
git commit -m "feat: add product browsing pages"

git add client/src/pages/Contact.jsx client/src/pages/Cart.jsx client/src/pages/Checkout.jsx client/src/pages/Orders.jsx
git commit -m "feat: add forms cart and order history"

git branch feature/admin-page
git checkout feature/admin-page
git add client/src/pages/Admin.jsx
git commit -m "feat: add mobile and order admin page"
git checkout main
git merge feature/admin-page

git remote add origin https://github.com/<YOUR-USERNAME>/mobile-store.git
git push -u origin main
```

If Git asks for your identity, configure it once with your own details:
`git config --global user.name "Your Name"` and
`git config --global user.email "you@example.com"`. If the remote already exists,
use `git remote set-url origin <YOUR-REPOSITORY-URL>` instead of adding it again.
After making later changes, use `git add`, `git commit`, and `git push`.

## 9. Practical coverage and final checklist

- **P1:** Node/npm/Git checks, installation steps, and run commands.
- **P2:** Responsive Home/About layouts; Flexbox, Grid, relative units, and 600px media query.
- **P3:** JavaScript arrays/functions, `filter`/`map`, React state, event handlers, and product search.
- **P4:** Separate Header, Footer, Navbar, MobileCard, and CartItem reusable components.
- **P5:** MobileCard props, add-to-cart callback, and shared parent state.
- **P6:** Router pages and validated Contact/Checkout forms.
- **P7:** Home uses `fetch`, `useEffect`, loading/error state, and external sample-product data; shop products use MongoDB.
- **P8:** Express root/about/JSON routes plus dedicated user, mobile, and order routers.
- **P9 and P11:** Their individual practical descriptions were not included in the supplied brief; confirm the required topics with your instructor. API and database integration concepts are demonstrated in the project.
- **P10:** Mongoose models, `.env`, async connection, connection error handling, and server startup after connection.
- **P12:** Separate React/Express processes, ports 5173/2020, CORS, and frontend `fetch`.
- **P13:** Git init, commits, feature branch, checkout, merge, remote, and push commands.
- **P14:** MongoDB CRUD APIs for the user, mobile, and order collections; Admin exercises product and order operations.

Before submitting, check that:

- [ ] MongoDB is running and `npm run dev` reports a successful connection.
- [ ] Client runs at port 5173 and API runs at port 2020.
- [ ] At least two products can be added and displayed from MongoDB.
- [ ] Search, filters, details, cart quantity limits, checkout, and Orders work.
- [ ] Admin can add/edit/delete a mobile and change order status.
- [ ] All three CRUD APIs return the expected success and error status codes.
- [ ] Postman screenshots contain no secrets or real personal information.
- [ ] `.env` is not tracked or pushed to GitHub.
- [ ] `cd client; npm.cmd run build` completes successfully.

## 10. Ten likely viva questions

1. **What are props and state?** Props are values passed from a parent component; state is data a component can update, causing React to render again.
2. **What is `useEffect`?** A React hook used to run side effects, such as fetching data after a component renders.
3. **What is an Express route?** A rule that connects an HTTP method and URL to server code that handles the request.
4. **What is a Mongoose model?** A JavaScript interface based on a schema that creates, reads, updates, and deletes MongoDB documents.
5. **What is CORS?** A browser security mechanism; the server's CORS middleware permits the frontend at another origin to call this API.
6. **What are CRUD methods?** Create, Read, Update, and Delete; this project commonly uses POST, GET, PUT, and DELETE.
7. **Why do we use `.env`?** It keeps environment-specific values, such as a database URL, outside source code.
8. **What is Git branching?** A branch is an independent line of work that lets us develop a feature without changing the main branch immediately.
9. **What is Git merge?** Merge brings the changes from one branch into another branch.
10. **How does React communicate with Express?** React sends HTTP requests with `fetch`; Express processes them, reads/writes MongoDB through Mongoose, and returns JSON.
"# fullstack-final-project"   gitinit  git add .  git commit -m "first commit"  git brach -M main  git remote add origin https://github.com/tushar-895/fullstack-final-project.git  git push -u origin main
"# fullstack-final-project" 
