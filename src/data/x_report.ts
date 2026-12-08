import * as moment from "moment-timezone";
import { readU16BE, readU24, readU32BE } from "../utils";
import { ProtocolXAnalogues } from "./modules/x_analogues";
import { ProtocolXAskollEs2ScooterData } from "./modules/x_askoll_es2_scooter_data";
import { ProtocolXAstraGenericCanData, ProtocolXAstraGenericCanDataEntry } from "./modules/x_astra_generic_can_data";
import { ProtocolXAstraDebugDataType, ProtocolXAstraDebugNvData, ProtocolXAstraGenericDebugData } from "./modules/x_astra_generic_debug_data";
import { ProtocolXBatteryUsageStatistics } from "./modules/x_battery_usage_statistics";
import { ProtocolXCar2Data } from "./modules/x_car2_data";
import { ProtocolXCarrierTwoWayAlarms } from "./modules/x_carrier_2_way_alarms";
import { ProtocolXCarrierTemperatureData } from "./modules/x_carrier_temperature_data";
import { ProtocolXCashInTransitStatus } from "./modules/x_cash_in_transit_status";
import { ProtocolXDevicePower } from "./modules/x_device_power";
import { ProtocolXDigitals } from "./modules/x_digitals";
import { ProtocolXDriverBehaviour } from "./modules/x_driver_behaviour";
import { ProtocolXDriverId } from "./modules/x_driver_id";
import { ProtocolXEcon3Byte } from "./modules/x_econ_3_byte";
import { ProtocolXEcooterScooterData } from "./modules/x_ecooter_scooter_data";
import { ProtocolXEcooterSerialNumbers } from "./modules/x_ecooter_serial_numbers";
import { ProtocolXFmsDriverId } from "./modules/x_fms_driver_id";
import { ProtocolXFmsDriverWorkingStates } from "./modules/x_fms_driver_working_states";
import { ProtocolXFmsInJourneyData } from "./modules/x_fms_in_journey_data";
import { ProtocolXFmsInJourneyHighRes } from "./modules/x_fms_in_journey_high_res";
import { ProtocolXFmsJourneyStartData } from "./modules/x_fms_journey_start_data";
import { ProtocolXFmsJourneyStopData } from "./modules/x_fms_journey_stop_data";
import { ProtocolXGeofences } from "./modules/x_geofences";
import { ProtocolXGnssExtendedData } from "./modules/x_gnss_extended_data";
import { ProtocolXGnssStopReportData } from "./modules/x_gnss_stop_report_data";
import { ProtocolXGoingGreenTheCoreBikeData } from "./modules/x_going_green_the_core_bike_data";
import { ProtocolXGpsData } from "./modules/x_gps_data";
import { ProtocolXGsmNetworkInfo } from "./modules/x_gsm_network_info";
import { ProtocolXNmea2000Data } from "./modules/x_nmea_2000_data";
import { ProtocolXObdDtcCodes } from "./modules/x_obd_dtc_codes";
import { ProtocolXObdInJourneyData } from "./modules/x_obd_in_journey_data";
import { ProtocolXObdJourneyStopData } from "./modules/x_obd_journey_stop_data";
import { ProtocolXOneWireTemperatureProbe } from "./modules/x_one_wire_temperature_probe";
import { ProtocolXRayvoltEBicycle } from "./modules/x_rayvolt_e_bicycle";
import { ProtocolXRedforgeWeight } from "./modules/x_redforge_weight";
import { ProtocolXSegwayNinebotEs4Sharing } from "./modules/x_segway_ninebot_es4_sharing";
import { ProtocolXSensor, ProtocolXSensorType, ProtocolXSensors } from "./modules/x_sensors";
import { ProtocolXSignalQuality } from "./modules/x_signal_quality";
import { ProtocolXSimCardSerialNumber } from "./modules/x_sim_card_serial_number";
import { ProtocolXSimSubscriberId } from "./modules/x_sim_subscriber_id";
import { ProtocolXStarsAcimMotorControllerData } from "./modules/x_stars_acim_motor_controller_data";
import { ProtocolXTorrotMuviBatteryData } from "./modules/x_torrot_muvi_battery_data";
import { ProtocolXTorrotMuviScooterData } from "./modules/x_torrot_muvi_scooter_data";
import { ProtocolXDriverIdSource } from "./x_driver_id_source";
import { ProtocolXReason } from "./x_reason";
import { ProtocolXReasonLabel } from "./x_reason_labels";
import { ProtocolXReportStatus } from "./x_report_status";
import { ProtocolXHeinzmannData } from "./modules/x_heinzmann";
import { ProtocolZModule32 } from "./modules/z_mod32";
import { ProtocolZModule33 } from "./modules/z_mod33";
import { ProtocolZModule34 } from "./modules/z_mod34";
import { ProtocolZModule35 } from "./modules/z_mod35";
import { ProtocolZModule36 } from "./modules/z_mod36";
import { ProtocolZModule37 } from "./modules/z_mod37";
import { ProtocolZModule38 } from "./modules/z_mod38";
import { ProtocolZModule39 } from "./modules/z_mod39";
import { ProtocolXLoginData } from "./x_login_data";
import { ProtocolXBeacon, ProtocolXBeacons, ProtocolXBeaconType } from "./modules/x_beacons";
import { ProtocolXGritterDataBsEn15430 } from "./modules/x_gritter_data_bs_en_15430";
import { ProtocolXDriverAlcoholTestData } from "./modules/x_driver_alcohol_test_data";

const binutils = require('binutils64');

export class ProtocolXReport
{
    public timestamp?: moment.Moment;
    public sequenceNumber?: number;
    public reasons: ProtocolXReason[] = [];
    public statusFlags?: number;
    public status?: ProtocolXReportStatus;
    public rawModuleMask: bigint;
    public rawRtcTime: number;
    public rawReasonFlags: number;
    public rawStatusFlags: number;
    public rawGpsTimeDateLastKnownGood: number;

    public devicePower?: ProtocolXDevicePower;
    public gpsData?: ProtocolXGpsData;
    public digitals?: ProtocolXDigitals;
    public analogues?: ProtocolXAnalogues;
    public driverBehaviour?: ProtocolXDriverBehaviour;
    public signalQuality?: ProtocolXSignalQuality;
    public gsmNetworkInfo?: ProtocolXGsmNetworkInfo;
    public geofences?: ProtocolXGeofences;
    public driverId?: ProtocolXDriverId;
    public driverAlcoholTestData?: ProtocolXDriverAlcoholTestData;
    public fmsJourneyStartData?: ProtocolXFmsJourneyStartData;
    public gnssStopReportData?: ProtocolXGnssStopReportData;
    public fmsInJourneyData?: ProtocolXFmsInJourneyData;
    public obdInJourneyData?: ProtocolXObdInJourneyData;
    public obdDtcCodes?: ProtocolXObdDtcCodes;
    public fmsJourneyStopData?: ProtocolXFmsJourneyStopData;
    public obdJourneyStopData?: ProtocolXObdJourneyStopData;
    public carrierTemperatureData?: ProtocolXCarrierTemperatureData;
    public oneWireTemperatureProbe?: ProtocolXOneWireTemperatureProbe;
    public carrierTwoWayAlarms?: ProtocolXCarrierTwoWayAlarms;
    public rayvoltEBicycle?: ProtocolXRayvoltEBicycle;
    public econ3Byte?: ProtocolXEcon3Byte;
    public gritterDataBsEn15430?: ProtocolXGritterDataBsEn15430;
    public beacons?: ProtocolXBeacons;
    public redforgeWeight?: ProtocolXRedforgeWeight;
    public nmea2000Data?: ProtocolXNmea2000Data;
    public simSubscriberId?: ProtocolXSimSubscriberId;
    public simCardSerialNumber?: ProtocolXSimCardSerialNumber;
    public fmsDriverId?: ProtocolXFmsDriverId;
    public fmsInJourneyHighRes?: ProtocolXFmsInJourneyHighRes;
    public fmsDriverWorkingStates?: ProtocolXFmsDriverWorkingStates;
    public segwayNinebotEs4Sharing?: ProtocolXSegwayNinebotEs4Sharing;
    public sensors?: ProtocolXSensors;
    public goingGreenTheCoreBikeData?: ProtocolXGoingGreenTheCoreBikeData;
    public ecooterScooterData?: ProtocolXEcooterScooterData;
    public torrotMuviScooterData?: ProtocolXTorrotMuviScooterData;
    public ecooterSerialNumbers?: ProtocolXEcooterSerialNumbers;
    public askollEs2ScooterData?: ProtocolXAskollEs2ScooterData;
    public cashInTransitStatus?: ProtocolXCashInTransitStatus;
    public torrotMuviBatteryData?: ProtocolXTorrotMuviBatteryData;
    public batteryUsageStatistics?: ProtocolXBatteryUsageStatistics;
    public starsAcimMotorControllerData?: ProtocolXStarsAcimMotorControllerData;
    public car2Data?: ProtocolXCar2Data;
    public gnssExtendedData?: ProtocolXGnssExtendedData;
    public astraGenericCanData?: ProtocolXAstraGenericCanData;
    public heinzmannData?: ProtocolXHeinzmannData;
    public astraGenericDebugData?: ProtocolXAstraGenericDebugData;
    public zMod32?: ProtocolZModule32
    public zMod33?: ProtocolZModule33;
    public zMod34?: ProtocolZModule34;
    public zMod35?: ProtocolZModule35
    public zMod36?: ProtocolZModule36;
    public zMod37?: ProtocolZModule37;
    public zMod38?: ProtocolZModule38;
    public zMod39?: ProtocolZModule39;
    
    constructor(){}

    static fromReader (reader: any, loginData?: ProtocolXLoginData): ProtocolXReport
    {
        let report = new ProtocolXReport();

        report.sequenceNumber = reader.ReadUInt8();

        let moduleMask: bigint = BigInt(0);
        for (let i = 0; i < 6; i++)
        {
            moduleMask |= BigInt(reader.ReadUInt8());
            if (i !== 5) moduleMask <<= BigInt(8);
        }
        report.rawModuleMask = moduleMask;

        let julianSecs = reader.ReadUInt32();
        report.rawRtcTime = julianSecs;
        report.timestamp = moment.tz('1980-01-06T00:00:00', 'UTC').add(julianSecs, 'seconds');

        let reasonFlags = reader.ReadUInt32();
        report.rawReasonFlags = reasonFlags;
        
        for (let i = 0; i < ProtocolXReasonLabel.COUNT; i++)
        {
            let mask = 1 << i;
            if ((reasonFlags & mask) === mask)
            {
                report.reasons.push(new ProtocolXReason(i, ProtocolXReasonLabel[i]))
            }
        }

        report.statusFlags = reader.ReadUInt16();
        report.rawStatusFlags = report.statusFlags;

        report.status = new ProtocolXReportStatus();
        report.status.ignitionState = (report.statusFlags! & 0x1) !== 0;
        report.status.businessMode = (report.statusFlags! & 0x2) === 0;
        report.status.gpsValid = (report.statusFlags! & 0x4) === 0;
        report.status.networkRoaming = (report.statusFlags! & 0x8) !== 0;
        report.status.reportsToFollow = (report.statusFlags! & 0x10) !== 0;
        report.status.storedReport = (report.statusFlags! & 0x20) !== 0;
        report.status.immobilised = (report.statusFlags! & 0x40) !== 0;
        report.status.rs232ExternalDeviceReadError = (report.statusFlags! & 0x80) !== 0;
        report.status.gpsJammerDetected = (report.statusFlags! & 0x100) !== 0;
        report.status.luggageCompartmentUnlocked = (report.statusFlags! & 0x200) === 0;
        report.status.backupBatteryCharging = (report.statusFlags! & 0x400) !== 0;
        report.status.despatchMode = (report.statusFlags! & 0x800) !== 0;

        // DEVICE POWER
        if ((moduleMask & ProtocolXDevicePower.mask) === ProtocolXDevicePower.mask)
        {
            report.devicePower = new ProtocolXDevicePower(
                reader.ReadUInt8() * 0.2,
                reader.ReadUInt8()
            )
        }

        // GPS DATA
        if ((moduleMask & ProtocolXGpsData.mask) === ProtocolXGpsData.mask)
        {
            report.rawGpsTimeDateLastKnownGood = reader.ReadUInt32();
            report.gpsData = new ProtocolXGpsData(
                reader.ReadInt32() / 1000000,
                reader.ReadInt32() / 1000000,
                reader.ReadUInt8() * 2,
                reader.ReadUInt8() * 2,
                reader.ReadUInt8() * 2,
                reader.ReadUInt8() * 20,
                reader.ReadUInt16() / 10
            )
        }

        // DIGITALS
        if ((moduleMask & ProtocolXDigitals.mask) === ProtocolXDigitals.mask)
        {
            report.digitals = new ProtocolXDigitals(
                reader.ReadUInt16(),
                reader.ReadUInt16()
            )
        }

        // ANALOGUES
        if ((moduleMask & ProtocolXAnalogues.mask) === ProtocolXAnalogues.mask)
        {
            report.analogues = new ProtocolXAnalogues(
                reader.ReadUInt16(),
                reader.ReadUInt16()
            )
        }

        // DRIVER BEHAVIOUR
        if ((moduleMask & ProtocolXDriverBehaviour.mask) === ProtocolXDriverBehaviour.mask)
        {
            report.driverBehaviour = new ProtocolXDriverBehaviour(
                reader.ReadUInt8() / 10,
                reader.ReadUInt8() / 10,
                reader.ReadUInt8() / 10,
                reader.ReadUInt8() / 10,
                reader.ReadUInt8() / 10,
                reader.ReadUInt8() / 10,
                reader.ReadUInt16()
            )
        }

        // SIGNAL QUALITY
        if ((moduleMask & ProtocolXSignalQuality.mask) === ProtocolXSignalQuality.mask)
        {
            let sqByte = reader.ReadUInt8();
            report.signalQuality = new ProtocolXSignalQuality(
                sqByte & 0x0F,
                -111 + (((sqByte >> 4) & 0x0F) * 4)
            )
        }

        // GSM NETWORK INFO
        if ((moduleMask & ProtocolXGsmNetworkInfo.mask) === ProtocolXGsmNetworkInfo.mask)
        {
            report.gsmNetworkInfo = new ProtocolXGsmNetworkInfo(
                reader.ReadUInt16(),
                reader.ReadUInt16()
            )
        }

        // GEOFENCES
        if ((moduleMask & ProtocolXGeofences.mask) === ProtocolXGeofences.mask)
        {
            report.geofences = new ProtocolXGeofences(
                reader.ReadUInt8()
            )
        }

        // DRIVER ID
        if ((moduleMask & ProtocolXDriverId.mask) === ProtocolXDriverId.mask)
        {
            let src: ProtocolXDriverIdSource = ProtocolXDriverIdSource.NONE;
            switch (reader.ReadUInt8())
            {
                case 1:
                    src = ProtocolXDriverIdSource.IBUTTON;
                    break;
                case 2:
                    src = ProtocolXDriverIdSource.RFID;
                    break;
                case 3:
                    src = ProtocolXDriverIdSource.BLUETOOTH;
                    break;
                case 4:
                    src = ProtocolXDriverIdSource.CR002_CARD_READER;
                    break;
            }
            report.driverId = new ProtocolXDriverId(
                src,
                reader.ReadBytes(8).toString('hex').toUpperCase()
            )
        }

        // DRIVER ALCOHOL TEST DATA
        if ((moduleMask & ProtocolXDriverAlcoholTestData.mask) === ProtocolXDriverAlcoholTestData.mask)
        {
            const rawStatus = reader.ReadUInt8();
            
            report.driverAlcoholTestData = new ProtocolXDriverAlcoholTestData(
                rawStatus,
                (rawStatus & 0x01) === 0x01,
                reader.ReadUInt16()
            );

            // skip reserved
            reader.ReadBytes(5);
        }

        // FMS JOURNEY-START DATA
        if ((moduleMask & ProtocolXFmsJourneyStartData.mask) === ProtocolXFmsJourneyStartData.mask)
        {
            report.fmsJourneyStartData = new ProtocolXFmsJourneyStartData(
                reader.ReadUInt16()
            )
        }

        // GNSS STOP-REPORT DATA
        if ((moduleMask & ProtocolXGnssStopReportData.mask) === ProtocolXGnssStopReportData.mask)
        {
            let lifetimeOdoKm = reader.ReadUInt8();
            lifetimeOdoKm <<= 8;
            lifetimeOdoKm |= reader.ReadUInt8();
            lifetimeOdoKm <<= 8;
            lifetimeOdoKm |= reader.ReadUInt8();

            report.gnssStopReportData = new ProtocolXGnssStopReportData(
                lifetimeOdoKm,
                reader.ReadUInt16()
            )
        }

        // FMS IN-JOURNEY DATA
        if ((moduleMask & ProtocolXFmsInJourneyData.mask) === ProtocolXFmsInJourneyData.mask)
        {
            report.fmsInJourneyData = new ProtocolXFmsInJourneyData(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8() * 32,
                reader.ReadUInt8() * 32,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt16() / 10,
                reader.ReadUInt8() - 40,
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt8(),
                reader.ReadUInt32() / 2
            )
        }

        // OBD IN-JOURNEY DATA
        if ((moduleMask & ProtocolXObdInJourneyData.mask) === ProtocolXObdInJourneyData.mask)
        {
            report.obdInJourneyData = new ProtocolXObdInJourneyData(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8() * 32,
                reader.ReadUInt8() * 32,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt16() / 10,
                reader.ReadUInt8() - 40,
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt8(),
                reader.ReadUInt16() / 10
            )
        }

        // OBD DTC CODES
        if ((moduleMask & ProtocolXObdDtcCodes.mask) === ProtocolXObdDtcCodes.mask)
        {
            report.obdDtcCodes = new ProtocolXObdDtcCodes(
                reader.ReadBytes(5).toString('ascii'),
                reader.ReadBytes(5).toString('ascii'),
                reader.ReadBytes(5).toString('ascii'),
                reader.ReadBytes(5).toString('ascii'),
                reader.ReadBytes(5).toString('ascii')
            )
        }

        // FMS JOURNEY-STOP DATA
        if ((moduleMask & ProtocolXFmsJourneyStopData.mask) === ProtocolXFmsJourneyStopData.mask)
        {
            let lifetimeOdoKm = reader.ReadUInt8();
            lifetimeOdoKm <<= 8;
            lifetimeOdoKm |= reader.ReadUInt8();
            lifetimeOdoKm <<= 8;
            lifetimeOdoKm |= reader.ReadUInt8();

            report.fmsJourneyStopData = new ProtocolXFmsJourneyStopData(
                lifetimeOdoKm,
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16() / 10,
                reader.ReadUInt16(),
                reader.ReadUInt16() * 5
            )
        }

        // OBD JOURNEY-STOP DATA
        if ((moduleMask & ProtocolXObdJourneyStopData.mask) === ProtocolXObdJourneyStopData.mask)
        {
            let lifetimeOdoKm = reader.ReadUInt8();
            lifetimeOdoKm <<= 8;
            lifetimeOdoKm |= reader.ReadUInt8();
            lifetimeOdoKm <<= 8;
            lifetimeOdoKm |= reader.ReadUInt8();

            report.obdJourneyStopData = new ProtocolXObdJourneyStopData(
                lifetimeOdoKm,
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16()
            )
        }

        // CARRIER TEMPERATURE DATA
        if ((moduleMask & ProtocolXCarrierTemperatureData.mask) === ProtocolXCarrierTemperatureData.mask)
        {
            if (loginData?.protocolId === 'Z')
            {
                reader.ReadBytes(17);
            }
            else
            {
                report.carrierTemperatureData = new ProtocolXCarrierTemperatureData(
                    reader.ReadUInt16() / 10,
                    reader.ReadUInt16() / 10,
                    reader.ReadUInt16() / 10,
                    reader.ReadUInt16() / 10,
                    reader.ReadUInt16() / 10,
                    reader.ReadUInt16() / 10,
                    reader.ReadUInt8() / 2,
                    reader.ReadUInt8() / 2,
                    reader.ReadUInt8() / 2,
                    reader.ReadUInt8(),
                    reader.ReadUInt16() * 2,
                    reader.ReadUInt16() * 2,
                    reader.ReadUInt16(),
                    readU24(reader)
                )
            }
        }

        // ONE-WIRE TEMPERATURE PROBE
        if ((moduleMask & ProtocolXOneWireTemperatureProbe.mask) === ProtocolXOneWireTemperatureProbe.mask)
        {
            report.oneWireTemperatureProbe = new ProtocolXOneWireTemperatureProbe(
                (reader.ReadUInt16() / 10) - 550,
                (reader.ReadUInt16() / 10) - 550,
                (reader.ReadUInt16() / 10) - 550,
                (reader.ReadUInt16() / 10) - 550
            )
        }

        // CARRIER TWO-WAY ALARMS
        if ((moduleMask & ProtocolXCarrierTwoWayAlarms.mask) === ProtocolXCarrierTwoWayAlarms.mask)
        {
            if (loginData?.protocolId === 'Z')
            {
                reader.ReadBytes(10);
            }
            else
            {
                report.carrierTwoWayAlarms = new ProtocolXCarrierTwoWayAlarms(
                    reader.ReadUInt8(),
                    reader.ReadBytes(16)
                )
            }
        }

        // RAYVOLT E-BICYCLE
        if ((moduleMask & ProtocolXRayvoltEBicycle.mask) === ProtocolXRayvoltEBicycle.mask)
        {
            if (loginData?.protocolId === 'Z')
            {
                reader.ReadBytes(19);
            }
            else
            {
                report.rayvoltEBicycle = new ProtocolXRayvoltEBicycle(
                    reader.ReadUInt32(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt8(),
                    reader.ReadUInt8() / 4,
                    reader.ReadInt8(),
                    reader.ReadUInt8() / 2,
                    reader.ReadUInt16()
                )
                // skip reserved bytes
                reader.ReadBytes(2);
            }
        }

        // ECON 3-BYTE
        if ((moduleMask & ProtocolXEcon3Byte.mask) === ProtocolXEcon3Byte.mask)
        {
            report.econ3Byte = new ProtocolXEcon3Byte(
                readU24(reader)
            )
        }

        // GRITTER DATA (BS EN 15430)
        if ((moduleMask & ProtocolXGritterDataBsEn15430.mask) === ProtocolXGritterDataBsEn15430.mask)
        {
            report.gritterDataBsEn15430 = new ProtocolXGritterDataBsEn15430(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8() / 10,
                reader.ReadUInt8()
            )
        }


        // REDFORGE WEIGHT
        if ((moduleMask & ProtocolXRedforgeWeight.mask) === ProtocolXRedforgeWeight.mask)
        {
            report.redforgeWeight = new ProtocolXRedforgeWeight(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8()
            )
        }

        // NMEA 2000 DATA
        if ((moduleMask & ProtocolXNmea2000Data.mask) === ProtocolXNmea2000Data.mask)
        {
            if (loginData?.protocolId === 'Z')
            {
                reader.ReadBytes(6);
            }
            else
            {
                report.nmea2000Data = new ProtocolXNmea2000Data(
                    reader.ReadInt16() * 0.004,
                    reader.ReadInt16() * 0.004,
                    reader.ReadUInt8(),
                    reader.ReadUInt8(),
                    reader.ReadUInt16(),
                    reader.ReadUInt8(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16() * 10,
                    reader.ReadUInt16(),
                    reader.ReadUInt32(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt8(),
                    reader.ReadUInt8(),
                    reader.ReadUInt32() * 0.01,
                    reader.ReadUInt16() * 0.001,
                    reader.ReadUInt16() * 0.01,
                    reader.ReadUInt16() * 0.01,
                    reader.ReadBytes(16)
                )
            }
        }

        // SIM SUBSCRIBER ID
        if ((moduleMask & ProtocolXSimSubscriberId.mask) === ProtocolXSimSubscriberId.mask)
        {
            report.simSubscriberId = new ProtocolXSimSubscriberId(
                BigInt(`0x${reader.ReadBytes(7).toString('hex')}`).toString()
            )
        }

        // SIM CARD SERIAL NUMBER
        if ((moduleMask & ProtocolXSimCardSerialNumber.mask) === ProtocolXSimCardSerialNumber.mask)
        {
            report.simCardSerialNumber = new ProtocolXSimCardSerialNumber(
                reader.ReadBytes(20).toString('ascii')
            )
        }

        // FMS DRIVER-ID
        if ((moduleMask & ProtocolXFmsDriverId.mask) === ProtocolXFmsDriverId.mask)
        {
            report.fmsDriverId = new ProtocolXFmsDriverId(
                reader.ReadBytes(19).toString('ascii'),
                reader.ReadBytes(19).toString('ascii')
            )
        }

        // FMS IN-JOURNEY HIGH-RES
        if ((moduleMask & ProtocolXFmsInJourneyHighRes.mask) === ProtocolXFmsInJourneyHighRes.mask)
        {
            report.fmsInJourneyHighRes = new ProtocolXFmsInJourneyHighRes(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8() * 32,
                reader.ReadUInt8() * 32,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt16() / 10,
                reader.ReadUInt8() - 40,
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt8(),
                reader.ReadUInt32() / 1000
            )
        }

        // FMS DRIVER WORKING STATES
        if ((moduleMask & ProtocolXFmsDriverWorkingStates.mask) === ProtocolXFmsDriverWorkingStates.mask)
        {
            if (loginData?.protocolId === 'Z')
            {
                reader.ReadBytes(1);
            }
            else
            {
                report.fmsDriverWorkingStates = new ProtocolXFmsDriverWorkingStates(
                    reader.ReadUInt32(),
                    reader.ReadUInt8()
                )
            }
        }

        // SEGWAY NINEBOT ES4 SHARING
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule32.mask) === ProtocolZModule32.mask)
            {
                report.zMod32 = new ProtocolZModule32(
                    reader.ReadUInt8(),
                    reader.ReadInt8(),
                    reader.ReadUInt16() / 10,
                    reader.ReadInt16() / 10,
                    readU24(reader),
                    reader.ReadUInt16(),
                    reader.ReadInt16(),
                    reader.ReadInt8(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadUInt16(),
                    reader.ReadUInt8()
                );
            }
        }
        else if ((moduleMask & ProtocolXSegwayNinebotEs4Sharing.mask) === ProtocolXSegwayNinebotEs4Sharing.mask)
        {
            report.segwayNinebotEs4Sharing = new ProtocolXSegwayNinebotEs4Sharing(
                reader.ReadUInt8() / 10,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8()
            )
        }

        // SENSORS
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule33.mask) === ProtocolZModule33.mask)
            {
                report.zMod33 = new ProtocolZModule33(
                    reader.ReadUInt8(),
                    reader.ReadInt8(),
                    reader.ReadInt8(),
                    reader.ReadInt16(),
                    reader.ReadInt16(),
                    reader.ReadUInt32(),
                    reader.ReadUInt8(),
                    reader.ReadUInt8(),
                    reader.ReadInt16(),
                    reader.ReadInt16(),
                    reader.ReadUInt8(),
                    reader.ReadUInt8(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadInt8(),
                    reader.ReadUInt8(),
                    reader.ReadUInt32(),
                    reader.ReadUInt32(),
                    reader.ReadUInt8()
                )
            }
        }
        else if ((moduleMask & ProtocolXSensors.mask) === ProtocolXSensors.mask)
        {
            report.sensors = new ProtocolXSensors();

            for (let i = 0; i < 6; i++)
            {
                let b1 = reader.ReadUInt8();
                let rawType = b1 & 0x0F;
                let sensor = new ProtocolXSensor(
                    i,
                    rawType === 1 ? ProtocolXSensorType.TEMPERATURE 
                        : rawType === 2 ? ProtocolXSensorType.HUMIDITY 
                        : rawType === 3 ? ProtocolXSensorType.LIGHT
                        : ProtocolXSensorType.UNASSIGNED,
                    (b1 & 0xF0) !== 0
                );
                if (sensor.type !== ProtocolXSensorType.UNASSIGNED)
                {
                    switch (sensor.type)
                    {
                        case ProtocolXSensorType.TEMPERATURE:
                            sensor.temperatureDeg = reader.ReadInt16() / 100;
                            break;
                        case ProtocolXSensorType.HUMIDITY:
                            sensor.humidityPercent = reader.ReadUInt16() / 100;
                            break;
                        default:
                            reader.ReadBytes(2);
                            break;
                    }

                    if (!report.sensors.sensors) report.sensors.sensors = [];
                    report.sensors.sensors.push(sensor);
                }
                else
                {
                    reader.ReadBytes(2);
                }
            }
        }

        // GOING GREEN "THE CORE" BIKE DATA
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule34.mask) === ProtocolZModule34.mask)
            {
                report.zMod34 = new ProtocolZModule34(reader.ReadBytes(38));
            }
        }
        else if ((moduleMask & ProtocolXGoingGreenTheCoreBikeData.mask) === ProtocolXGoingGreenTheCoreBikeData.mask)
        {
            report.goingGreenTheCoreBikeData = new ProtocolXGoingGreenTheCoreBikeData(
                reader.ReadUInt16() * 0.0015
            )
        }

        // ECOOTER E1/E2 SCOOTER DATA
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule35.mask) === ProtocolZModule35.mask)
            {
                report.zMod35 = new ProtocolZModule35(
                    reader.ReadBytes(17).toString('ascii'),
                    reader.ReadBytes(12),
                    reader.ReadBytes(20),
                    reader.ReadBytes(4),
                    reader.ReadBytes(12),
                    reader.ReadBytes(20),
                    reader.ReadBytes(8).toString('ascii'),
                    reader.ReadBytes(10).toString('ascii'),
                    reader.ReadUInt8(),
                    reader.ReadUInt8(),
                    reader.ReadUInt8()
                );
            }
        }
        else if ((moduleMask & ProtocolXEcooterScooterData.mask) === ProtocolXEcooterScooterData.mask)
        {
            report.ecooterScooterData = new ProtocolXEcooterScooterData(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadInt8(),
                reader.ReadInt8(),
                reader.ReadInt16() * 10,
                reader.ReadUInt8()
            )
            // skip reserved bytes
            reader.ReadBytes(2);
        }

        // TORROT MUVI SCOOTER DATA
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule36.mask) === ProtocolZModule36.mask)
            {
                report.zMod36 = new ProtocolZModule36(reader.ReadBytes(9));
            }
        }
        else if ((moduleMask & ProtocolXTorrotMuviScooterData.mask) === ProtocolXTorrotMuviScooterData.mask)
        {
            report.torrotMuviScooterData = new ProtocolXTorrotMuviScooterData(
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadInt16() / 10,
                reader.ReadInt16() / 10,
                reader.ReadInt16() / 10,
                reader.ReadInt16() / 10,
                reader.ReadUInt16() / 10,
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16() / 10,
                reader.ReadUInt16() / 10,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt16(),
                reader.ReadUInt32(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8() / 0.22745,
                reader.ReadUInt8() / 0.3921,
                reader.ReadInt8(),
                reader.ReadInt32() * 100,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8()
            )
            // skip reserved bytes
            reader.ReadBytes(2);
        }

        // ECOOTER SERIAL NUMBERS
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule37.mask) === ProtocolZModule37.mask)
            {
                report.zMod37 = new ProtocolZModule37(
                    reader.ReadInt8(),
                    reader.ReadInt8(),
                    reader.ReadInt8(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                    reader.ReadUInt16(),
                );
            }
        }
        else if ((moduleMask & ProtocolXEcooterSerialNumbers.mask) === ProtocolXEcooterSerialNumbers.mask)
        {
            report.ecooterSerialNumbers = new ProtocolXEcooterSerialNumbers(
                reader.ReadBytes(16).toString('ascii'),
                reader.ReadBytes(16).toString('ascii')
            )
        }

        // ASKOLL ES2 SCOOTER DATA
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule38.mask) === ProtocolZModule38.mask)
            {
                report.zMod38 = new ProtocolZModule38(
                    reader.ReadBytes(26)
                )
            }
        }
        else if ((moduleMask & ProtocolXAskollEs2ScooterData.mask) === ProtocolXAskollEs2ScooterData.mask)
        {
            let julianSecs = reader.ReadUInt32();
            let timestamp = moment.utc('1980-01-06T00:00:00').add(julianSecs, 'seconds');
            report.askollEs2ScooterData = new ProtocolXAskollEs2ScooterData(
                timestamp,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt32(),
                reader.ReadUInt32(),
                reader.ReadInt8(),
                reader.ReadUInt16() * 100,
                reader.ReadUInt8() * 100,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt32() * 100,
                reader.ReadUInt16() * 100,
                reader.ReadUInt16(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt16() * 10,
                reader.ReadUInt16(),
                reader.ReadUInt8() * 0.1,
                reader.ReadUInt8()
            )
            // skip reserved bytes
            reader.ReadBytes(2);
        }

        // CASH IN TRANSIT STATUS
        if (loginData?.protocolId === 'Z')
        {
            if ((moduleMask & ProtocolZModule39.mask) === ProtocolZModule39.mask)
            {
                report.zMod39 = new ProtocolZModule39(
                    reader.ReadBytes(71)
                );
            }
        }
        else if ((moduleMask & ProtocolXCashInTransitStatus.mask) === ProtocolXCashInTransitStatus.mask)
        {
            report.cashInTransitStatus = new ProtocolXCashInTransitStatus(
                reader.ReadUInt8(),
                reader.ReadBytes(5)
            )
        }

        // TORROT MUVI BATTERY DATA
        if ((moduleMask & ProtocolXTorrotMuviBatteryData.mask) === ProtocolXTorrotMuviBatteryData.mask)
        {
            report.torrotMuviBatteryData = new ProtocolXTorrotMuviBatteryData(
                reader.ReadBytes(13).toString('ascii'),
                reader.ReadBytes(13).toString('ascii'),
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                readU24(reader) * 0.1,
                readU24(reader) * 0.1,
                reader.ReadUInt8(),
                reader.ReadBytes(2)
            )
        }

        // BATTERY USAGE STATISTICS
        if ((moduleMask & ProtocolXBatteryUsageStatistics.mask) === ProtocolXBatteryUsageStatistics.mask)
        {
            report.batteryUsageStatistics = new ProtocolXBatteryUsageStatistics(
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader),
                readU24(reader)
            )
        }

        // STARS ACIM MOTOR CONTROLLER DATA
        if ((moduleMask & ProtocolXStarsAcimMotorControllerData.mask) === ProtocolXStarsAcimMotorControllerData.mask)
        {
            report.starsAcimMotorControllerData = new ProtocolXStarsAcimMotorControllerData(
                reader.ReadInt16(),
                reader.ReadInt16(),
                reader.ReadInt16(),
                reader.ReadInt16(),
                reader.ReadInt16(),
                reader.ReadInt16(),
                reader.ReadInt16() / 100,
                reader.ReadUInt8(),
                reader.ReadInt16() / 100,
                reader.ReadInt16() / 100,
                reader.ReadInt16(),
                reader.ReadInt16(),
                reader.ReadUInt8(),
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16()
            )
            let julianSecs = reader.ReadUInt32();
            let timestamp = moment.utc('1980-01-06T00:00:00').add(julianSecs, 'seconds');
            report.starsAcimMotorControllerData.canEventDateTime = timestamp;
            // skip reserved bytes
            reader.ReadBytes(4);
        }

        // "CAR2" DATA
        if ((moduleMask & ProtocolXCar2Data.mask) === ProtocolXCar2Data.mask)
        {
            report.car2Data = new ProtocolXCar2Data(
                reader.ReadUInt16(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt16(),
                reader.ReadUInt16(),
                reader.ReadUInt16()
            )
            let julianSecs = reader.ReadUInt32();
            let timestamp = moment.utc('1980-01-06T00:00:00').add(julianSecs, 'seconds');
            report.car2Data.canEventDateTime = timestamp;
            report.car2Data.reserved = reader.ReadBytes(8);
        }

        // GNSS EXTENDED DATA
        if ((moduleMask & ProtocolXGnssExtendedData.mask) === ProtocolXGnssExtendedData.mask)
        {
            report.gnssExtendedData = new ProtocolXGnssExtendedData(
                reader.ReadUInt32(),
                reader.ReadInt32(),
                reader.ReadInt32(),
                reader.ReadUInt8() * 2,
                reader.ReadUInt8() * 2,
                reader.ReadUInt8() * 2,
                reader.ReadUInt8() * 20,
                reader.ReadUInt16() * 100,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadUInt8() * 0.1,
                reader.ReadUInt8(),
                reader.ReadUInt8(),
                reader.ReadBytes(4)
            )
        }

        // BEACONS (formerly CM2010 MOBILITY SCOOTER CONTROLLER)
        if ((moduleMask & ProtocolXBeacons.mask) === ProtocolXBeacons.mask)
        {
            const beacons = new ProtocolXBeacons();
            beacons.beacons = [];
            const beaconCount = reader.ReadUInt8();
            const beaconsBytesLength = reader.ReadUInt16();
            // skip reserved bytes
            reader.ReadBytes(4);

            let beaconsBytesUsed = 0;
            while (beaconsBytesUsed < beaconsBytesLength && beacons.beacons.length < beaconCount)
            {
                if ((beaconsBytesLength - beaconsBytesUsed) < 12)
                {
                    // not enough bytes available to read core beacon data
                    break;
                }

                const beacon = new ProtocolXBeacon();
                beacon.macAddress = reader.ReadBytes(6).toString('hex').toUpperCase();
                beacon.rssi = reader.ReadInt8();
                beacon.isCompanion = reader.ReadUInt8() === 1;
                beacon.lastSeenS = reader.ReadUInt16();
                beacon.type = reader.ReadUInt8();
                const beaconMetaDataBytesLength = reader.ReadUInt8();

                beaconsBytesUsed += 12;

                if ((beaconsBytesLength - beaconsBytesUsed) < beaconMetaDataBytesLength)
                {
                    // not enough bytes available for meta-data
                    break;
                }

                const rawMetadata: Buffer = reader.ReadBytes(beaconMetaDataBytesLength);
                beaconsBytesUsed += beaconMetaDataBytesLength;

                const metadataReader = new binutils.BinaryReader(rawMetadata);

                switch (beacon.type)
                {
                    case ProtocolXBeaconType.HEIGHT:
                        beacon.heightCm = metadataReader.ReadUInt16();
                        break;
                }

                beacons.beacons.push(beacon);
            }

            if (beaconsBytesUsed !== beaconsBytesLength)
            {
                // did not consume all of the beacon bytes, skip anything unused and treat as invalid
                reader.ReadBytes(beaconsBytesLength - beaconsBytesUsed);
            }
            else
            {
                report.beacons = beacons;
            }
        }

        // ASTRA GENERIC CAN DATA
        if ((moduleMask & ProtocolXAstraGenericCanData.mask) === ProtocolXAstraGenericCanData.mask)
        {

            let byteCount = reader.ReadUInt16() - 6;
            
            if (byteCount >= 13 && (byteCount % 13) === 0)
            {
                report.astraGenericCanData = new ProtocolXAstraGenericCanData();

                // skip reserved
                reader.ReadBytes(4);

                let entryCount = byteCount / 13;

                for (let i = 0; i < entryCount; i++)
                {
                    if (!report.astraGenericCanData.entries) report.astraGenericCanData.entries = [];
                    report.astraGenericCanData.entries.push(
                        new ProtocolXAstraGenericCanDataEntry(
                            reader.ReadUInt32(),
                            reader.ReadBytes(8),
                            reader.ReadUInt8()
                        )
                    );
                }
            }
            else if (byteCount > 0)
            {
                reader.ReadBytes(byteCount);
            }
        }

        // HEINZMANN ED-DISPLAY
        if ((moduleMask & ProtocolXHeinzmannData.mask) === ProtocolXHeinzmannData.mask)
        {
            report.heinzmannData = new ProtocolXHeinzmannData(
                reader.ReadUInt8(),
                (reader.ReadUInt16() / 1000),
                reader.ReadUInt32(),
                reader.ReadUInt32(),
                reader.ReadBytes(2)
            );
        }

        // ASTRA GENERIC DEBUG DATA
        if ((moduleMask & ProtocolXAstraGenericDebugData.mask) === ProtocolXAstraGenericDebugData.mask)
        {
            let payloadSize = reader.ReadUInt16() - 1;
            let payloadType = reader.ReadUInt8();

            switch (payloadType)
            {
                case ProtocolXAstraDebugDataType.NV_DATA:
                    // skip type length
                    reader.ReadBytes(2);
                    report.astraGenericDebugData = new ProtocolXAstraGenericDebugData();
                    report.astraGenericDebugData.nvData = new ProtocolXAstraDebugNvData(
                        readU16BE(reader),
                        readU32BE(reader),
                        readU32BE(reader)
                    );
                    report.astraGenericDebugData.nvData.watchdogLevels = [];
                    for (let i = 0; i < 15; i++)
                    {
                        report.astraGenericDebugData.nvData.watchdogLevels.push(readU16BE(reader));
                    }
                    let wdgServiceName: Buffer = reader.ReadBytes(8);
                    if (wdgServiceName[0] !== 0)
                    {
                        report.astraGenericDebugData.nvData.watchdogServiceName = wdgServiceName.toString('ascii');
                    }
                    break;
                default:
                    // skip payload
                    if (payloadSize > 0)
                    {
                        reader.ReadBytes(payloadSize);
                    }
                    break;
            }
        }

        return report;
    }
}