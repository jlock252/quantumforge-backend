const SerialPort = require('serialport');
const Readline = require('@serialport/parser-readline');

const port = new SerialPort({
  path: '/dev/ttyUSB0', // Change this based on your device, e.g. /dev/ttyACM0
  baudRate: 9600,
  autoOpen: false
});

const parser = port.pipe(new Readline({ delimiter: '\r\n' }));

port.open((err) => {
  if (err) {
    return console.log('Error opening port: ', err.message);
  }
  console.log('Serial Port Opened');
});

parser.on('data', (data) => {
  console.log('Received from Arduino:', data);
});

const sendCommandToArduino = (command) => {
  if (port.isOpen) {
    port.write(command + '\n', (err) => {
      if (err) {
        return console.error('Error on write: ', err.message);
      }
      console.log('Command sent to Arduino:', command);
    });
  } else {
    console.error('Serial port is not open.');
  }
};

module.exports = { sendCommandToArduino };
