## Environment Variables

Create a `.env` file in the root directory and add:

```env
MONGO_URI=mongodb://localhost:27017/barangayBolasiDB
JWT_SECRET=

EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASS=

GANACHE_PRIVATE_KEY=
CONTRACT_ADDRESS=

PORT=5000

npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken nodemailer web3 axios
npm install --save-dev nodemon

npm init -y
npm install react react-dom react-router-dom axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
