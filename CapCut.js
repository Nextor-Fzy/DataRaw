let obj = JSON.parse($response.body);
if (obj.data) {
    obj.data.is_vip = true;
    obj.data.vip_expired_time = 4092599333;
    if (obj.data.subs_info) {
        obj.data.subs_info = [
            {
                "status": "active",
                "vip_type": "pro",
                "expired_time": 4092599333,
                "start_time": 1700000000
            }
        ];
    }
}
$done({ body: JSON.stringify(obj) });