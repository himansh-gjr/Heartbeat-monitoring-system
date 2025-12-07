import rawEvents from "../events.json";
import alertSerivce from "./alert.service";
import { isEventValid } from "./event-validator";
import monitorServiceHeartBeat from "./monitor.service";
import { Alert, RawEvent, ServiceWiseEvents } from "./types";


function transformAndValidateEvents(rawEvents: RawEvent[]): ServiceWiseEvents {

    const serviceWiseEvents: ServiceWiseEvents = {}

    for (const rawEvent of rawEvents) {
        if (isEventValid(rawEvent) && rawEvent.service && rawEvent.timestamp) {
            const { service, timestamp } = rawEvent;

            if (!serviceWiseEvents[service]) {
                serviceWiseEvents[service] = []
            }

            serviceWiseEvents[service].push(timestamp)

        }
    }

    return serviceWiseEvents;
}

transformAndValidateEvents(rawEvents)

function main(rawEvents: RawEvent[]) {

    const serviceWiseEvents: ServiceWiseEvents = transformAndValidateEvents(rawEvents);
    const alerts: Alert[] = []

    for (const service in serviceWiseEvents) {
        const heartbeatTimestamps = serviceWiseEvents[service];
        const response = monitorServiceHeartBeat(service, heartbeatTimestamps)

        const { isAlert, alertTimestamp } = response;

        if (isAlert) {
            const alert = alertSerivce(service, alertTimestamp)
            alerts.push(alert)
        }

    }

    return alerts;

}

// monitor event for service

console.log(main(rawEvents))

export default main;
