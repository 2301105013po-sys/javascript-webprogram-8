var express = require('express');
var router = express.Router();
const request = require('request');

router.get('/', function(req, res, next) {
    const text = 'Hello World';
    const options = {
        url: 'https://api.qrserver.com/v1/create-qr-code/',
        qs: {
            size: '150x150',
            data: text
        },
        encoding: null
    };

    request(options, function (error, response, body) {
        if (!error && response.statusCode == 200) {
        res.set('Content-Type', 'image/png'); 
        res.send(body);
        } else {
        res.status(500).json({ error: 'Failed to fetch QR code' });
        }
    });
});

module.exports = router;