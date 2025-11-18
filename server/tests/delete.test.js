const request = require("supertest");
const app = require("../src/app");
const path = require("path");

let uploadedId;

beforeAll(async () => {
  const response = await request(app)
    .post("/images/upload")
    .attach("image", path.join(__dirname, "__assets__", "sample.jpg"));

  uploadedId = response.body.id;
});

describe("Delete Tests", () => {
  it("should delete an uploaded image", async () => {
    const response = await request(app).delete(`/images/${uploadedId}`);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Image deleted successfully");
  });

  it("should return 404 for missing image", async () => {
    const response = await request(app).delete(`/images/wrongid`);
    expect(response.status).toBe(404);
  });
});
