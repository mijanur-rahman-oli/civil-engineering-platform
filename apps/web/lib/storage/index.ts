// S3/CloudFront Storage Service
// Requires: @aws-sdk/client-s3, @aws-sdk/s3-request-presigner, sharp

export async function uploadImage(buffer: Buffer, key: string): Promise<{ url: string; width: number; height: number }> {
  // In development, return a placeholder
  if (process.env.NODE_ENV === "development" || !process.env.AWS_S3_BUCKET) {
    return { url: `https://picsum.photos/seed/${Date.now()}/1200/800`, width: 1200, height: 800 };
  }

  const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
  const sharp = (await import("sharp")).default;

  const s3 = new S3Client({ region: process.env.AWS_REGION! });
  const image = sharp(buffer);
  const metadata = await image.metadata();

  const optimized = await image
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toBuffer();

  const webpKey = key.replace(/\.[^.]+$/, ".webp");
  await s3.send(new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET!,
    Key: webpKey,
    Body: optimized,
    ContentType: "image/webp",
    CacheControl: "public, max-age=31536000, immutable",
  }));

  return {
    url: `https://${process.env.CLOUDFRONT_DOMAIN}/${webpKey}`,
    width: metadata.width ?? 0,
    height: metadata.height ?? 0,
  };
}

export async function uploadResume(buffer: Buffer, key: string): Promise<string> {
  if (process.env.NODE_ENV === "development" || !process.env.AWS_S3_BUCKET) {
    return key;
  }
  const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
  const s3 = new S3Client({ region: process.env.AWS_REGION! });
  await s3.send(new PutObjectCommand({
    Bucket: process.env.AWS_S3_BUCKET!,
    Key: key,
    Body: buffer,
    ContentType: "application/pdf",
  }));
  return key;
}

export async function getPresignedUploadUrl(key: string, contentType: string): Promise<string> {
  const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
  const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");
  const s3 = new S3Client({ region: process.env.AWS_REGION! });
  const command = new PutObjectCommand({ Bucket: process.env.AWS_S3_BUCKET!, Key: key, ContentType: contentType });
  return getSignedUrl(s3, command, { expiresIn: 300 });
}
