const assert = require("assert");
const { expect } = require("chai");

describe("User API Test", function () {

  it("Get User with id 2 should be success", async function () {
    const response = await fetch("https://reqres.in/api/users/2");
    const responseAPI = await response.json();

    //assert.strictEqual(response.status);
    //assert.strictEqual(responseAPI.data.first_name, "Janet");
    
    //chai
    console.log("Status:", response.status);
    console.log("Response JSON:", responseAPI);

    expect(response.status).to.equal(200);
    expect(responseAPI.data.id).to.equal(2);
    expect(responseAPI.data.first_name).to.include("Janet");
  });

  it("should create a user", async () => {
    const response = await fetch("https://reqres.in/api/users", {
      method: "POST",
      headers: {
        "x-api-key" : "reqres-free-v1",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "shinta",
        job: "leader",
      }),
    });

    const data = await response.json();
    //console.log(data);
    console.log("Status:", response.status);
    console.log("Nama:", data.name);
    console.log("Job:", data.job);
    expect(response.status).to.equal(201);
    expect(data.name).to.include("shinta");
  });

 it("should patch a user", async () => {
    const response = await fetch("https://reqres.in/api/users/2", {
      method: "PATCH",
      headers: {
        "x-api-key" : "reqres-free-v1",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "shinta",
        job: "IT",
      }),
    });

    const data = await response.json();
    //console.log(data);
    console.log("Status:", response.status);
    console.log("Nama:", data.name);
    console.log("Job:", data.job);
    expect(response.status).to.equal(200);
    expect(data.name).to.include("shinta");
  });
  it("should delete a user", async() => {
    const response = await fetch("https://reqres.in/api/users/2", {
      method: "DELETE",
      headers: {
        "x-api-key" : "reqres-free-v1",
        "Content-Type": "application/json",
      },
    });

    // biasanya API delete mengembalikan status 204 No Content
    expect(response.status).to.equal(204);

    console.log("Status:", response.status);
    const data = await response.text();
    console.log("Response body:", data);//biasanya datanya kosong

    expect(data).to.be.empty;
  });
});
