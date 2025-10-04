import AdminJS from "adminjs";
import * as AdminJSMongoose from "@adminjs/mongoose";
import Product from "../models/product.js";
import Category from "../models/category.js";
import User from "../models/user.js";
import Order from "../models/order.js";
import Transaction from "../models/transaction.js";
import { dark, light, noSidebar } from "@adminjs/themes";
import ConnectMongoDBSession from "connect-mongodb-session";
import session from "express-session";
import AdminJSExpress from "@adminjs/express";
import { COOKIE_PASSWORD } from "./config.js";

AdminJS.registerAdapter(AdminJSMongoose);

const DEFAULT_ADMIN = {
  email: "admin@gmail.com",
  password: 12345678,
};

const authenticate = async (email, password) => {
  if (email === DEFAULT_ADMIN.email && password === DEFAULT_ADMIN.password) {
    return Promise.resolve(DEFAULT_ADMIN);
  }
};

export const buildAdminJS = async (app) => {
  const admin = new AdminJS({
    resources: [
      { resource: Product },
      { resource: Category },
      { resource: Order },
      { resource: User },
      { resource: Transaction },
    ],
    branding: {
      companyName: "Ekart",
      withMadeWithLove: false,
      favicon:
        "https://www.google.com/url?sa=i&url=https%3A%2F%2Fefckart-admin.com%2F&psig=AOvVaw0mYDQK3CxJB2Z9N-Z3nxEM&ust=1758623040350000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMjX5MWT7I8DFQAAAAAdAAAAABAE",
      logo: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fefckart-admin.com%2F&psig=AOvVaw0mYDQK3CxJB2Z9N-Z3nxEM&ust=1758623040350000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMjX5MWT7I8DFQAAAAAdAAAAABAE",
      defaultTheme: dark.id,
      availableThemes: [dark, light, noSidebar],
      rootPath: "/admin",
    },
  });

  const MongoDBStore = ConnectMongoDBSession(session);

  const sessionStore = new MongoDBStore({
    uri: process.env.MONGO_URI,
    collection: "sessions",
  });

  const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
    admin,
    {
      authenticate,
      cookieName: "adminjs",
      cookiePassword: COOKIE_PASSWORD,
    },
    null,
    {
      store: sessionStore,
      resave: true,
      saveUninitialized: true,
      secret: COOKIE_PASSWORD,
      cookie: {
        httpOnly: process.env.NODE_ENV === "production",
        secure: process.env.NODE_ENV === "production",
      },
      name: "adminjs",
    }
  );

  app.use(admin.options.rootPath, adminRouter);
};
