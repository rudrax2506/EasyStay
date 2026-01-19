import { Webhook } from "svix";
import User from "../models/User.js";

// API Controller Function to Manage Clerk User with database
// POST /api/clerk
const clerkWebhooks = async (req, res) => {
    try {
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

        // 1. Get headers
        const headers = {
            "svix-id": req.headers["svix-id"],
            "svix-timestamp": req.headers["svix-timestamp"],
            "svix-signature": req.headers["svix-signature"],
        };

        // 2. Verify with Raw Body (Buffer to String)
        const payload = req.body.toString();
        await whook.verify(payload, headers);

        // 3. Parse data after successful verification
        const { data, type } = JSON.parse(payload);

        const userData = {
            _id: data.id,
            email: data.email_addresses[0].email_address,
            username: (data.first_name || "") + " " + (data.last_name || ""),
            image: data.image_url,
        };

        // 4. Handle Database Operations
        switch (type) {
            case "user.created": {
                await User.create(userData);
                console.log(`✅ User Created: ${data.id}`);
                break;
            }

            case "user.updated": {
                await User.findByIdAndUpdate(data.id, userData);
                console.log(`🔄 User Updated: ${data.id}`);
                break;
            }

            case "user.deleted": {
                await User.findByIdAndDelete(data.id);
                console.log(`❌ User Deleted: ${data.id}`);
                break;
            }

            default:
                break;
        }

        res.json({ success: true, message: "Webhook processed successfully" });

    } catch (error) {
        console.error("Webhook Error:", error.message);
        res.status(400).json({ success: false, message: error.message });
    }
};

export default clerkWebhooks;