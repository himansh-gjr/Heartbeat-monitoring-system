function alertSerivce(service:string, alertAt:string) {
    const alert = {
        service,
        alert_at:alertAt
    };

    return alert;
}

export default alertSerivce;
