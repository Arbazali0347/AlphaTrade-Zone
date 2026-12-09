import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import r2Client from "../configs/r2.js";
import { randomUUID } from "crypto";
import path from "path";

const uploadToR2 = async (fileBuffer, mimetype, originalname) => {
  assertR2Configured(true);

  const fileExtension = path.extname(originalname).toLowerCase();
  const key = `gallery/${randomUUID()}${fileExtension}`;

  const command = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: key,
    Body: fileBuffer,
    ContentType: mimetype,
  });

  await r2Client.send(command);

  return {
    key,
    url: `${process.env.R2_PUBLIC_URL.replace(/\/$/, "")}/${key}`,
  };
};

export const deleteFromR2 = async (key) => {
  assertR2Configured(false);

  await r2Client.send(
    new DeleteObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
    })
  );
};

const assertR2Configured = (includePublicUrl) => {
  const required = [
    "R2_ACCOUNT_ID",
    "R2_ACCESS_KEY_ID",
    "R2_SECRET_ACCESS_KEY",
    "R2_BUCKET_NAME",
    ...(includePublicUrl ? ["R2_PUBLIC_URL"] : []),
  ];
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`Cloudflare R2 configuration is missing: ${missing.join(", ")}`);
  }
};

export default uploadToR2;