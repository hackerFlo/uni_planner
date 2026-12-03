const { createHash } = require('node:crypto');
const { z } = require('zod');
const { DomainError } = require('../domain/errors');

const keyPattern = /^[a-z0-9][a-z0-9_-]{0,47}$/;
const versionPattern = /^[a-f0-9]{16}$/;
const agentAvatarKeySchema = z.string().regex(keyPattern);
const MAX_IMAGE_BYTES = 16 * 1024;
const MAX_PROFILES = 32;
const pngSignature = Buffer.from('89504e470d0a1a0a', 'hex');

const avatarRegistrationSchema = z.strictObject({
  agentAvatarKey: agentAvatarKeySchema,
  pngBase64: z.string().min(60).max(4 * Math.ceil(MAX_IMAGE_BYTES / 3)),
});

function invalidImage() {
  throw new DomainError('VALIDATION_ERROR', 'Use a PNG no larger than 16 KiB or 256×256 pixels');
}

function decodeAvatar(base64) {
  const image = Buffer.from(base64, 'base64');
  if (image.length < 45 || image.length > MAX_IMAGE_BYTES || image.toString('base64') !== base64
    || !image.subarray(0, 8).equals(pngSignature) || image.readUInt32BE(8) !== 13
    || image.toString('ascii', 12, 16) !== 'IHDR') invalidImage();
  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  if (!width || !height || width > 256 || height > 256) invalidImage();

  // Bound the container and reject trailing bytes, animation and missing image data.
  let imageData = false;
  for (let offset = 33; offset + 12 <= image.length;) {
    const length = image.readUInt32BE(offset);
    const kind = image.toString('ascii', offset + 4, offset + 8);
    const end = offset + 12 + length;
    if (end > image.length || kind === 'acTL' || kind === 'fcTL' || kind === 'fdAT') invalidImage();
    if (kind === 'IDAT' && length > 0) imageData = true;
    if (kind === 'IEND') {
      if (!imageData || length !== 0 || end !== image.length) invalidImage();
      return image;
    }
    offset = end;
  }
  invalidImage();
}

function setAgentAvatar(db, context, { agentAvatarKey, pngBase64 }) {
  const { userId } = context;
  const image = decodeAvatar(pngBase64);
  const version = createHash('sha256').update(image).digest('hex').slice(0, 16);
  const previous = db.prepare('SELECT version FROM agent_avatars WHERE user_id=? AND avatar_key=?').get(userId, agentAvatarKey);
  if (previous?.version === version) return { agentAvatarKey, version };
  if (!previous && db.prepare('SELECT count(*) n FROM agent_avatars WHERE user_id=?').get(userId).n >= MAX_PROFILES) {
    throw new DomainError('VALIDATION_ERROR', 'Agent avatar limit reached');
  }
  db.prepare(`INSERT INTO agent_avatars(user_id,avatar_key,version,png) VALUES(?,?,?,?)
    ON CONFLICT(user_id,avatar_key) DO UPDATE SET version=excluded.version,png=excluded.png`)
    .run(userId, agentAvatarKey, version, image);
  db.prepare('UPDATE planner_versions SET revision=revision+1 WHERE user_id=?').run(userId);
  return { agentAvatarKey, version };
}

function requireAgentAvatar(db, context, key) {
  if (!db.prepare('SELECT 1 FROM agent_avatars WHERE user_id=? AND avatar_key=?').get(context.userId, key)) {
    throw new DomainError('VALIDATION_ERROR', 'Register this agent avatar on this account first');
  }
}

function readAgentAvatar(db, userId, key, version) {
  if (!keyPattern.test(key) || !versionPattern.test(version)) return null;
  return db.prepare('SELECT png FROM agent_avatars WHERE user_id=? AND avatar_key=? AND version=?').get(userId, key, version)?.png ?? null;
}

module.exports = { agentAvatarKeySchema, avatarRegistrationSchema, setAgentAvatar, requireAgentAvatar, readAgentAvatar };
