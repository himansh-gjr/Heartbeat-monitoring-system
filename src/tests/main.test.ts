import main from "../main";
import { RawEvent } from "../types";

describe('Heartbeat Monitoring System', () => {

    test('A working alert case - with no consecutive misses', () => {

        const events: RawEvent[] = [
            { service: 'email', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:02:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:03:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:01:00Z' },
        ];

        const alerts = main(events);

        expect(alerts).toHaveLength(0);

    })

    test('A working alert case - with 3 consecutive misses for email service', () => {

        const events: RawEvent[] = [
            { service: 'email', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:02:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:06:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:01:00Z' },
        ];

        const alerts = main(events);

        expect(alerts).toEqual([{
            service: 'email',
            alert_at: '2025-08-04T10:03:00.000Z'
        }]);

    })

    test('A “near-miss” case (only 2 missed → no alert)', () => {

        const events: RawEvent[] = [
            { service: 'email', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:02:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:04:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:00:00Z' },
        ];

        const alerts = main(events);

        expect(alerts).toHaveLength(0);

    })

    test('Unordered events', () => {

        const events: RawEvent[] = [
            { service: 'email', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:02:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:03:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:00:00Z' },
        ];

        const alerts = main(events);

        expect(alerts).toHaveLength(0);

    })

    test('At least 1 malformed event', () => {

        const events: RawEvent[] = [
            { service: 'email', timestamp: '2025-08-04T10:00:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email'},
            { service: 'email', timestamp: 'invalid-timestamp' },
            { service: 'email', timestamp: '2025-08-04T10:01:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:02:00Z' },
            { service: 'email', timestamp: '2025-08-04T10:03:00Z' },
            { service: 'sms', timestamp: '2025-08-04T10:00:00Z' },
        ];

        const alerts = main(events);

        expect(alerts).toHaveLength(0);

    })

});
