const express = require('express');
const pool = require('./database');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const port = process.env.PORT || 3000;

const app = express();

// The front-end runs on another port, so CORS must allow it to send cookies
app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
app.use(express.json());
app.use(cookieParser());

// JWT helpers 
const secret = "wad_hw4_secret_change_me";
const maxAge = 60 * 60; // 1 hour, in seconds

const generateJWT = (id) => {
    return jwt.sign({ id }, secret, { expiresIn: maxAge });
};

// Middleware: only lets the request through if it carries a valid JWT cookie
const requireAuth = (req, res, next) => {
    const token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ error: "Not authenticated" });
    }
    jwt.verify(token, secret, (err, decodedToken) => {
        if (err) {
            return res.status(401).json({ error: "Invalid token" });
        }
        req.userId = decodedToken.id;
        next();
    });
};

// Auth routes 

// Is the user logged in? Used by the Vue router guard.
app.get('/auth/authenticate', (req, res) => {
    const token = req.cookies.jwt;
    let authenticated = false;
    if (token) {
        try {
            jwt.verify(token, secret);
            authenticated = true;
        } catch (err) {
            authenticated = false;
        }
    }
    res.json({ authenticated });
});

// Signup: check if the user exists, if not insert it, then return a JWT
app.post('/auth/signup', async (req, res) => {
    try {
        console.log("a signup request has arrived");
        const { email, password } = req.body;

        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length !== 0) {
            return res.status(401).json({ error: "User is already registered" });
        }

        const salt = await bcrypt.genSalt();
        const bcryptPassword = await bcrypt.hash(password, salt);
        const authUser = await pool.query(
            "INSERT INTO users(email, password) values ($1, $2) RETURNING *",
            [email, bcryptPassword]
        );

        const token = generateJWT(authUser.rows[0].id);
        res.status(201)
            .cookie('jwt', token, { maxAge: maxAge * 1000, httpOnly: true })
            .json({ user_id: authUser.rows[0].id, token });
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});

// Login: check email + password, return a JWT
app.post('/auth/login', async (req, res) => {
    try {
        console.log("a login request has arrived");
        const { email, password } = req.body;

        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) {
            return res.status(401).json({ error: "User is not registered" });
        }

        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) {
            return res.status(401).json({ error: "Incorrect password" });
        }

        const token = generateJWT(user.rows[0].id);
        res.status(201)
            .cookie('jwt', token, { maxAge: maxAge * 1000, httpOnly: true })
            .json({ user_id: user.rows[0].id, token });
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});

// Logout: delete the JWT cookie
app.get('/auth/logout', (req, res) => {
    console.log("a logout request has arrived");
    res.status(202).clearCookie('jwt').json({ msg: "cookie cleared" });
});

// Post routes (all protected) 

app.get('/posts', requireAuth, async (req, res) => {
    try {
        console.log("get posts request has arrived");
        // to_char keeps the date as plain text, so it doesn't shift by a day because of time zones
        const posts = await pool.query(
            "SELECT id, body, to_char(date, 'YYYY-MM-DD') AS date FROM posttable ORDER BY id"
        );
        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.get('/posts/:id', requireAuth, async (req, res) => {
    try {
        console.log("get a post with route parameter request has arrived");
        const { id } = req.params;
        const posts = await pool.query(
            "SELECT id, body, to_char(date, 'YYYY-MM-DD') AS date FROM posttable WHERE id = $1", [id]
        );
        res.json(posts.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.post('/posts', requireAuth, async (req, res) => {
    try {
        console.log("a post request has arrived");
        const post = req.body;
        const newpost = await pool.query(
            "INSERT INTO posttable(body) values ($1) RETURNING *", [post.body]
        );
        res.json(newpost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.put('/posts/:id', requireAuth, async (req, res) => {
    try {
        const { id } = req.params;
        const post = req.body;
        console.log("update request has arrived");
        const updatepost = await pool.query(
            "UPDATE posttable SET body = $2 WHERE id = $1 RETURNING *", [id, post.body]
        );
        res.json(updatepost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.delete('/posts/:id', requireAuth, async (req, res) => {
    try {
        const { id } = req.params;
        console.log("delete a post request has arrived");
        await pool.query("DELETE FROM posttable WHERE id = $1", [id]);
        res.json({ deleted: id });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.delete('/posts', requireAuth, async (req, res) => {
    try {
        console.log("delete all posts request has arrived");
        await pool.query("DELETE FROM posttable");
        res.json({ deleted: "all" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log("Server is listening to port " + port);
});