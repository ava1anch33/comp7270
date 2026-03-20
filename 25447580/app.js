require("dotenv").config();
const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

let db;

async function connectDB() {
    const uri = process.env.MONGODB_URI;
    const client = new MongoClient(uri);

    try {
        await client.connect();
        db = client.db(); 
        console.log("success connect MongoDB →", uri);
    } catch (error) {
        console.error("MongoDB connect failed:", error);
        process.exit(1); 
    }
}

connectDB().then(() => {
    function handleError(err, res) {
        res.status(500).json({ error: "server error" });
    }

    async function getMongoDBData(pipeline, defaultData = [{ category: "No Data", value: 0 }]) {
        const result = await db.collection("responses").aggregate(pipeline).toArray();
        return result.length > 0 ? result : defaultData;
    }

    async function GetBarData() {
        const pipeline = [
            {
                $match: {
                    faculty: { $exists: true, $ne: "" },
                    satisfaction: { $exists: true }
                }
            },
            {
                $group: {
                    _id: "$faculty",
                    avgSatisfaction: { $avg: "$satisfaction" }
                }
            },
            {
                $project: {
                    category: "$_id",
                    value: { $round: ["$avgSatisfaction", 2] }
                }
            },
            { $sort: { value: -1 } } 
        ];
        return await getMongoDBData(pipeline);
    }

    async function GetPieData() {
        const pipeline = [
            {
                $match: {
                    ageGroup: { $exists: true, $ne: "" }
                }
            },
            {
                $group: {
                    _id: "$ageGroup",
                    value: { $sum: 1 }
                }
            },
            {
                $project: {
                    category: "$_id",
                    value: 1
                }
            },
            { $sort: { value: -1 } } 
        ];
        return await getMongoDBData(pipeline);
    }

    async function GetMapData() {
        const pipeline = [
            {
                $match: {
                    country: { $exists: true, $ne: "", $ne: "OTHER" }
                }
            },
            {
                $group: {
                    _id: "$country",    
                    value: { $sum: 1 }
                }
            },
            {
                $project: {
                    id: "$_id",             
                    value: 1
                }
            }
        ];
        return await getMongoDBData(pipeline, [
            { id: "HONG KONG", value: 0 },
        ]);
    }

    // routes for render pages
    const renderPages = [
        { path: "/", view: "survey" },
        { path: "/charts/bar", view: "chart-bar", dataFunc: GetBarData },
        { path: "/charts/pie", view: "chart-pie", dataFunc: GetPieData },
        { path: "/charts/map", view: "chart-map", dataFunc: GetMapData },
    ];

    renderPages.forEach(({ path, view, dataFunc }) => {
        app.get(path, async (req, res) => {
            try {
                if (!dataFunc) {
                    return res.render(view);
                }
                const graphData = await dataFunc();
                res.render(view, { graphData });
            } catch (error) {
                handleError(error, res);
                res.render(view, { graphData: [] });
            }
        });
    });

    app.post("/submit", async (req, res) => {
        try {
            const response = {
                ageGroup: req.body.ageGroup,
                faculty: req.body.faculty || "Bussniess",  
                satisfaction: Number(req.body.satisfaction),
                country: req.body.country || "OTHER",   
                comment: req.body.comment || "",
                submittedAt: new Date()
            };

            const result = await db.collection("responses").insertOne(response);
            res.render("thanks");
        } catch (err) {
            res.status(500).send("server error, please try again later");
        }
    });

    app.listen(port, () => {
        console.log(`server running → http://localhost:${port}`);
    });
});