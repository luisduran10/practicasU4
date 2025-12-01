import React from 'react';
import { GluestackUIProvider as Provider } from '@gluestack-ui/themed';
import { config } from '@gluestack-ui/config';

export const GluestackUIProvider = ({ children }) => {
  return <Provider config={config}>{children}</Provider>;
};
