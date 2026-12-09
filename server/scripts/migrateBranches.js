import "dotenv/config";
import mongoose from "mongoose";
import Branch from "../models/branch.js";
import { CAMPUSES_DATA } from "../../client/src/data/data.js";

const fields = [
  "title",
  "shortLabel",
  "subtitle",
  "tagLabel",
  "address",
  "city",
  "timing",
  "phone",
  "isMain",
  "isNew",
  "directionsUrl",
  "mapSrc",
];

const migrateBranches = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI must be configured");
  }

  await mongoose.connect(process.env.MONGO_URI);
  let inserted = 0;

  for (const campus of CAMPUSES_DATA) {
    const branchData = Object.fromEntries(
      fields.map((field) => [field, campus[field]])
    );
    const result = await Branch.updateOne(
      { title: campus.title },
      { $setOnInsert: branchData },
      { upsert: true }
    );
    if (result.upsertedCount) inserted += 1;
  }

  console.log(`Migrated ${inserted} existing branches`);
};

migrateBranches()
  .catch((error) => {
    console.error("Branch migration failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
