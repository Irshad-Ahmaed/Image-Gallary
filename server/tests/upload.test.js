const request = require("supertest");
const app = require("../src/app");
const path = require("path");

describe("Upload Tests", () => {
  it("should upload a valid image", async () => {
    const response = await request(app)
      .post("/images/upload")
      .attach("image", path.join(__dirname, "__assets__", "sample.jpg"));

    expect(response.status).toBe(200);
    expect(response.body.id).toBeDefined();
  });

  it("should reject invalid file type", async () => {
    const response = await request(app)
      .post("/images/upload")
      .attach("image", path.join(__dirname, "__assets__", "wrong.txt"));

    expect(response.status).toBe(400);
  });

  test("should reject file larger than 3MB", async () => {
    const response = await request(app)
      .post("/images/upload")
      .attach("image", path.join(__dirname, "__assets__", "sample-large.jpg"));

    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/File size exceeds 3MB/i);
  });
});
