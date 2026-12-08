export class ProtocolXReportStatus
{
    public ignitionState?: boolean;
    public businessMode?: boolean;
    public gpsValid?: boolean;
    public networkRoaming?: boolean;
    public reportsToFollow?: boolean;
    public storedReport?: boolean;
    public immobilised?: boolean;
    public rs232ExternalDeviceReadError?: boolean;
    public gpsJammerDetected?: boolean;
    public luggageCompartmentUnlocked?: boolean;
    public backupBatteryCharging?: boolean;
    /** set only on the report entering despatch mode (sent with the ENTERING_SLEEP_MODE reason) */
    public despatchMode?: boolean;
}