const User = require("../models/user.model.js");

const registerUser = async (req, res) => {
	try {
		const { username, email, password } = req.body;

		if (!username || !email || !password) {
			return res.status(400).json({ message: "username, email and password are required" });
		}

		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res.status(400).json({ message: "User already exists" });
		}

		const user = await User.create({ username, email, password });
		return res.status(201).json({
			message: "User registered successfully",
			user: {
				id: user._id,
				username: user.username,
				email: user.email,
			},
		});
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};

const loginUser = async (req, res) => {
	try {
		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({ message: "email and password are required" });
		}

		const user = await User.findOne({ email });
		if (!user || user.password !== password) {
			return res.status(401).json({ message: "Invalid email or password" });
		}

		req.session.user = {
			id: user._id,
			username: user.username,
			email: user.email,
		};

		return res.status(200).json({
			message: "Login successful",
			user: req.session.user,
		});
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};

const logoutUser = async (req, res) => {
	try {
		if (!req.session) {
			return res.status(200).json({ message: "Logged out" });
		}

		req.session.destroy((error) => {
			if (error) {
				return res.status(500).json({ error: "Unable to logout" });
			}

			return res.status(200).json({ message: "Logout successful" });
		});
	} catch (error) {
		return res.status(500).json({ error: error.message });
	}
};

module.exports = { registerUser, loginUser, logoutUser };