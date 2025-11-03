const Work = mongoose.model(
    "Work",
    new mongoose.Schema({
        title: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String, required: true },
        link: { type: String, required: true },
        tech: { type: [String], default: [] }
    })
);
