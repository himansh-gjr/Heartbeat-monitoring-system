import { RawEvent } from "./types";

function isEventValid(event:RawEvent) {
    try {
    if(!event.service || !event.timestamp || isNaN(new Date(event.timestamp).getTime())) return false;

    return true;

    } catch (error) {
        return false;
    }

}

export {isEventValid}
