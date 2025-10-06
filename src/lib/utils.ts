import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Manifest } from '@farcaster/miniapp-core/src/manifest';
import {
  APP_BUTTON_TEXT,
  APP_DESCRIPTION,
  APP_ICON_URL,
  APP_NAME,
  APP_OG_IMAGE_URL,
  APP_PRIMARY_CATEGORY,
  APP_SPLASH_BACKGROUND_COLOR,
  APP_SPLASH_URL,
  APP_TAGS,
  APP_URL,
  APP_WEBHOOK_URL,
  APP_ACCOUNT_ASSOCIATION as _APP_ACCOUNT_ASSOCIATION,
} from './constants';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getMiniAppEmbedMetadata(ogImageUrl?: string) {
  return {
    version: 'next',
    imageUrl: ogImageUrl ?? APP_OG_IMAGE_URL,
    ogTitle: APP_NAME,
    ogDescription: APP_DESCRIPTION,
    ogImageUrl: ogImageUrl ?? APP_OG_IMAGE_URL,
    button: {
      title: APP_BUTTON_TEXT,
      action: {
        type: 'launch_frame',
        name: APP_NAME,
        url: APP_URL,
        splashImageUrl: APP_SPLASH_URL,
        iconUrl: APP_ICON_URL,
        splashBackgroundColor: APP_SPLASH_BACKGROUND_COLOR,
        description: APP_DESCRIPTION,
        primaryCategory: APP_PRIMARY_CATEGORY,
        tags: APP_TAGS,
      },
    },
  };
}

export async function getFarcasterDomainManifest(): Promise<Manifest> {
  return {
    "accountAssociation": {
      "header": "eyJmaWQiOjU2MDM0OSwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweDBCN0Y3ZGEwMkZlZUM4NkFGNDQ4NkFjNTM1RjQ4NTMyYjFFQzNiMzcifQ",
      "payload": "eyJkb21haW4iOiJ0cmliZS13YWl0bGlzdC13YXJwY2FzdC0zemx0LnZlcmNlbC5hcHAifQ",
      "signature": "MHg0N2VhOWNjMzNmMTIzNTMwNmE1NTc5NzZmZmE2OWRmNGE2MDM1YjU5MGEwMDdiYmI2MmM4NDQ3MTkwM2UwMTM4NTg0YWJhOWZiOTJhYWIzZjQ1YTg0ODZhYmIwMjMxMTkxOGY3Yzc0MWE5ODE5N2UxYzI0NDRiYjE0NzAyMTRiYTFj"
    },
    miniapp: {
      version: '1',
      name: APP_NAME ?? 'Neynar Starter Kit',
      homeUrl: APP_URL,
      iconUrl: APP_ICON_URL,
      imageUrl: APP_OG_IMAGE_URL,
      buttonTitle: APP_BUTTON_TEXT ?? 'Launch Mini App',
      splashImageUrl: APP_SPLASH_URL,
      splashBackgroundColor: APP_SPLASH_BACKGROUND_COLOR,
      webhookUrl: APP_WEBHOOK_URL,
    },
  };
}
