// TEMP DISABLE REDIS (for now)
export const connectRedis = async () => {
  console.log("Redis Disabled (continue project without it)");
};

const redisClient: any = {
  setEx: async () => {},
  get: async () => null,
  del: async () => {},
};

export default redisClient;