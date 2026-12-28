# mobile-booking

Use the same accepted reservation criterion and test court as [web-booking](web-booking.md). On a clean emulator or device install the sample app, connect it to an isolated running backend, and seed an available 18:00 slot. Verify the app uses its application service and that the fixture resets before each run.

1. Launch the app with clean state. Verify the availability view is usable.
2. Tap the available time and confirm. Run a Maestro assertion on the resulting confirmation. Correlate it with the booking result in the service. If the slot remains available after a confirmed booking, the run fails.
3. Record CLI and platform version, device ID or emulator model, command, backend or fixture evidence, and a screenshot or test output. Label platform gaps explicitly.

Example flow for a fixture with these accessibility labels:

~~~yaml
appId: com.startupskills.bookingfixture
---
- launchApp:
    clearState: true
- assertVisible: "Book a court"
- tapOn: "18:00"
- tapOn: "(?i)confirm booking"
- extendedWaitUntil:
    visible: "Booking confirmed"
    timeout: 12000
~~~

Use the app's actual package ID, accessible labels and app commands where they differ. Test a real Android or iOS runtime for a device result.
