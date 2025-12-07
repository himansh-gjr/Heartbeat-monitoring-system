import { allowedMisses, expectedIntervalSeconds } from "./constants";

function monitorServiceHeartBeat(service:string, heartbeatTimestamps:string[]) {

    /**
     * This sorting works only if the format is '2025-08-04T10:00:00Z'
     */
    heartbeatTimestamps.sort();

    let isAlert:boolean = false;
    let alertTimestamp:string = ""

    /**
     * we can calculate the expected heartbeat timestamp based using:
     * lastSeenHeartbeatTimestamp + (expectedIntervalSeconds*1000)
     */
    let lastSeenHeartbeatTimestamp = heartbeatTimestamps[0];

    for(const heartbeatTimestamp of heartbeatTimestamps){

        const timeGapBetweenHeartbeatsInSeconds:number = (new Date(heartbeatTimestamp).getTime() - new Date(lastSeenHeartbeatTimestamp).getTime()) / 1000 // divide by 1000 to convert miliseconds to seconds

        if(timeGapBetweenHeartbeatsInSeconds >= expectedIntervalSeconds * (allowedMisses + 1) ){
           alertTimestamp =  new Date(new Date(lastSeenHeartbeatTimestamp).getTime() + (expectedIntervalSeconds*1000)).toISOString()
           isAlert = true;
            break;
        }

        lastSeenHeartbeatTimestamp = heartbeatTimestamp;

    }

    return {
        isAlert: isAlert,
        alertTimestamp
    }

}

export default monitorServiceHeartBeat;
