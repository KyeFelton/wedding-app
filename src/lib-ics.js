// Tiny .ics generator for the "Add to calendar" magnet.
export function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kye and Katharine//Wedding//EN',
    'BEGIN:VEVENT',
    'UID:wedding-2027-10-02@kye-katharine',
    'DTSTAMP:20260101T000000Z',
    'DTSTART:20271002T080000Z', // 6pm AEST (+10:00)
    'DTEND:20271002T130000Z', // 11pm AEST
    'SUMMARY:Kye & Katharine’s wedding reception',
    'LOCATION:Kiln\\, Ace Hotel\\, Sydney',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'kye-and-katharine.ics' })
  a.click()
  URL.revokeObjectURL(url)
}
