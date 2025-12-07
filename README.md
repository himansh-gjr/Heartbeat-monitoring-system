## Project setup

Install dependencies
```
npm i
```
Run the project
```
npm run start
```

Run tests
```
npm run test
```

## Implementation overview


**Step 1: Clean and organize the events data**

Raw events and group them by service. During this step, we filter out ***malformed events*** by checking:
- Both `service` and `timestamp` fields are present
- The timestamp is a valid date format

Valid events get organized like this:
```javascript
{
  'email': ['2025-08-04T10:00:00Z', '2025-08-04T10:01:00Z'],
  'sms': ['2025-08-04T10:00:00Z', '2025-08-04T10:02:00Z']
}
```

**Step 2: Handle unordered events**

Sort all timestamps for each service.
for eg:
```javascript
const serviceWiseEvents = {
  'email': ['2025-08-04T10:00:00Z', '2025-08-04T10:01:00Z'],
  'sms': ['2025-08-04T10:00:00Z', '2025-08-04T10:02:00Z']
}

serviceWiseEvents[email].sort()

```

**Step 3: Detect missed heartbeats**

For each service timestamp:
1. Track the last seen heartbeat
2. Compare it with the current heartbeat
3. Calculate the time gap between them  (last seen heartbeat - current heartbeat timestamp)
4. If the gap is ≥  expectedIntervalSeconds * (allowedMisses + 1) (240 seconds) (4 missed intervals), we raise an alert
5. The alert timestamp is set to when the first heartbeat was expected but missed. We calculate alert timestamp from last seen heartbeat - (last seen heartbeat + expectedInterval)

**Step 4: Output alerts**

All alerts are returned as an array.

## Tests

- Working alert case (3+ consecutive misses)
- Near-miss case (only 2 misses, no alert)
- Unordered input handling
- Malformed events (missing fields, invalid timestamps)
