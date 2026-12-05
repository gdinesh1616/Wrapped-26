/**
 * Relationship Wrapped statistics for Chapter 3.
 *
 * Caveats preserved per specification:
 * - 128-day run means consecutive calendar days with at least one message recorded.
 * - Keyword themes and raw counts do not establish romantic intent or private feelings.
 */

export const REPORT_SUMMARY = {
  heroMessagesCount: 22000,
  heroMessagesSuffix: '+',
  activeDays: 283,
  activeDayRate: '77.7%',
  avgMessagesPerActiveDay: 77,
}

export const SENDER_BALANCE = {
  caption: 'Close to even across the year',
  participants: [
    {
      name: 'Praneeth',
      count: 11325,
      percentage: 51.8,
      tone: 'sakura',
    },
    {
      name: 'Dinesh',
      count: 10524,
      percentage: 48.2,
      tone: 'ocean',
    },
  ],
}

export const ACTIVITY_HIGHLIGHTS = [
  {
    id: 'most-talked-month',
    prompt: 'Which month did we talk the most?',
    label: 'The month we talked the most',
    value: 'October 2026',
    numericCount: 5277,
    detailSuffix: ' messages shared',
  },
  {
    id: 'most-talked-day',
    prompt: 'Which single day held the most messages?',
    label: "The day we couldn't stop talking",
    value: '5 September 2026',
    numericCount: 601,
    detailSuffix: ' messages in one day',
  },
  {
    id: 'favourite-weekday',
    prompt: 'Which day of the week was ours?',
    label: 'The day we talked most often',
    value: 'Saturday',
    detail: 'Our favourite day of the week to spend together',
  },
  {
    id: 'longest-run',
    prompt: 'How long did our active-day streak last?',
    label: 'Longest consecutive active-day run',
    numericValue: 128,
    valueSuffix: ' days',
    detail: '29 July – 3 December 2026 · consecutive calendar days with at least one message recorded',
  },
]

export const REPEATED_PHRASES = [
  { phrase: 'Ohh', count: 199 },
  { phrase: 'Ahaa', count: 183 },
  { phrase: 'Haa', count: 153 },
  { phrase: 'Yeah', count: 131 },
  { phrase: 'Yess', count: 116 },
  { phrase: 'Hmm', count: 107 },
  { phrase: 'Yeaa', count: 105 },
  { phrase: 'Yupp', count: 103 },
]

/**
 * Optional monthly activity breakdown.
 * Keep empty unless monthly counts are supplied.
 */
export const MONTHLY_ACTIVITY = []
