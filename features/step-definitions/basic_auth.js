import { Given, When, Then } from "@wdio/cucumber-framework";
import { browser, expect } from "@wdio/globals";

import BasicAuthPage from "../pageobjects/basic_auth.page.js";

When(
  /^I use basic auth to login with (\w+) and (.+)$/,
  async function (username, password) {
    this.username = username;
    this.password = password;
    await BasicAuthPage.login(username, password);
  }
);

Then(/^I should see a paragraph saying (.+)$/, async function (message) {
  if (message.toLowerCase().includes("not authorized")) {
    const authHeader = `Basic ${Buffer.from(
      `${this.username}:${this.password}`
    ).toString("base64")}`;
    const response = await fetch("https://the-internet.herokuapp.com/basic_auth", {
      headers: { Authorization: authHeader },
    });
    await expect(response.status).toBe(401);
    const text = await response.text();
    await expect(text).toContain("Not authorized");
    return;
  }

  await expect(BasicAuthPage.message).toBeExisting();
  await expect(BasicAuthPage.message).toHaveTextContaining(message);
});
