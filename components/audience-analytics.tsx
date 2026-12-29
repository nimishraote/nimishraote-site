'use client';

import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { audienceAllowed } from '../lib/audience';

export default function AudienceAnalytics() {
  const [ready, setReady] = useState(false);
  useEffect(() => { if (audienceAllowed()) setReady(true); }, []);
  return ready ? <Analytics beforeSend={event => audienceAllowed() ? event : null} /> : null;
}
