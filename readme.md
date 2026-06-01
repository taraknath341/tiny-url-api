## Node.js Server Setup (Express + MongoDB)

### Install Required Libraries

Run the following command in your terminal:

```bash
yarn install
```

### Create `.env` File

Create a file named **.env** in your project root directory and add the following:

```env
MONGODB_URL=<Paste your MongoDB URL here>
PORT=<Enter your custom port>
```

### Run the Server

```bash
yarn start
```

### Run the Server with hot reload

```bash
yarn run dev
```


### Security Tip

Never upload your `.env` file to GitHub.
Add `.env` to your `.gitignore` file:

```
.env
node_modules
```
