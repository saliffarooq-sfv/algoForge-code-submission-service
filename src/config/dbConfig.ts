import mongoose from 'mongoose';
import { serverConfig } from './server.config';

async function connectionToDB(): Promise<void> {
  try {
    if (serverConfig.NODE_ENV === 'development') {
      await mongoose.connect(serverConfig.ATLAS_DB_URL);
    } else if (serverConfig.NODE_ENV === 'production') {
      await mongoose.connect(serverConfig.ATLAS_DB_URL);
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log('Connection to DB failed', error);
    throw error;
  }
}

export default connectionToDB;
