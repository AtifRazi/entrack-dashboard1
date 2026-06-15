import React, { useState, useMemo, useEffect } from 'react';
import { 
  Activity, 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  BarChart3, 
  Settings, 
  Search, 
  Calendar, 
  Zap, 
  Sun, 
  TrendingUp, 
  AlertTriangle,
  Download,
  CheckCircle2,
  Trash2,
  RefreshCw,
  Info,
  DollarSign,
  Filter,
  FileCheck,
  Edit2,
  XCircle,
  Clock
} from 'lucide-react';

// HELPER FUNCTION: Get Current Timestamp String
const getFormattedTimestamp = () => {
  const now = new Date();
  const options = { 
    day: '2-digit', 
    month: 'short', 
    year: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit', 
    hour12: true 
  };
  return now.toLocaleString('en-US', options).replace(',', '');
};

// CONSOLIDATED SUBSTATIONS DIRECTLY ALIGNED WITH THE EXCEL SHEET LOCATIONS.CSV
const INITIAL_SUBSTATIONS = [
  { id: 'mrs_rec', name: 'Main Receiving Substation', icon: 'Zap', category: 'Utility', sheet: 'MRS.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'mrs_infra', name: 'Main Infra Substation', icon: 'Activity', category: 'Infrastructure', sheet: 'MRS.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'ab_ss1', name: 'Academic Block Substation- 01', icon: 'Activity', category: 'Academic', sheet: 'ABSS_01.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'ab_ss2', name: 'Academic Block Substation- 02', icon: 'Activity', category: 'Academic', sheet: 'ABSS_02.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'wtp_ss', name: 'WTP Subststion', icon: 'Activity', category: 'Infrastructure', sheet: 'WTPSS.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'sports_ss', name: 'Sports Complex Substation', icon: 'Activity', category: 'Sports', sheet: 'SCSS.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'hostel_ss', name: 'Hostel Substaion', icon: 'Activity', category: 'Residential', sheet: 'HSS.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'rp_ss', name: 'Research Park Substation', icon: 'Activity', category: 'Research', sheet: 'RPSS.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'shops', name: 'Shops', icon: 'Activity', category: 'Commercial', sheet: 'Shops.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'tp', name: 'Treatment Plant', icon: 'Activity', category: 'Infrastructure', sheet: 'TP.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'uncategorised', name: 'Uncategorised', icon: 'Activity', category: 'General', sheet: 'Uncategorised.csv', lastUpdated: getFormattedTimestamp() },
  { id: 'solar', name: 'Solar', icon: 'Sun', category: 'Solar', sheet: 'Solar.csv', lastUpdated: getFormattedTimestamp() },
];

// STRICT EXHAUSTIVE 100% COVERAGE MAPPING OF EVERY SINGLE METER PRESENT IN EXCEL SNIPPETS
const INITIAL_METERS = {
  mrs_rec: [
    { id: 'torrent_meter', name: 'Torrent HT Main Incomer', unit: 'KWH', factor: 2.5, code: 'TC MWH' },
    { id: 'ht_panel_1', name: 'HT Panel 1 Incomer-01', unit: 'KWH', factor: 1.0, code: 'IIT HT 1' },
    { id: 'ht_panel_2', name: 'HT Panel 2 Incomer-01', unit: 'KWH', factor: 1.0, code: 'IIT HT 2' },
    { id: 'ht_out_02', name: 'Outgoing 02 (Sport Complex SS)', unit: 'KWH', factor: 1.0, code: 'HT-OG2' },
    { id: 'ht_out_03', name: 'Outgoing 03 (Academic SS-02)', unit: 'KWH', factor: 1.0, code: 'HT-OG3' },
    { id: 'ht_out_04', name: 'Outgoing 04 (Spare/AB SS-01)', unit: 'KWH', factor: 1.0, code: 'HT-OG4' },
    { id: 'ht_out_05', name: 'Outgoing 05 (Research Park SS)', unit: 'KWH', factor: 1.0, code: 'HT-OG5' },
    { id: 'ht_out_06', name: 'Outgoing 06 (Main Infra SS)', unit: 'KWH', factor: 1.0, code: 'HT-OG6' }
  ],
  mrs_infra: [
    { id: 'incomer_1', name: 'Incomer No.01', unit: 'KWH', factor: 1.0, code: 'C' },
    { id: 'sps_02', name: 'SPS-02 (Sewage Pump)', unit: 'KWH', factor: 1.0, code: 'C1' },
    { id: 'street_light_panel', name: 'Street Light Panel', unit: 'KWH', factor: 1.0, code: 'C2' },
    { id: 'academic_borewell', name: 'Academic Borewell', unit: 'KWH', factor: 1.0, code: 'C3' },
    { id: 'substation_db', name: 'Substation DB', unit: 'KWH', factor: 1.0, code: 'C4' },
    { id: 'guest_house_1', name: 'Guest House LT Panel 1', unit: 'KWH', factor: 1.0, code: 'C5' },
    { id: 'incomer_2', name: 'Incomer No.02', unit: 'KWH', factor: 1.0, code: 'D' },
    { id: 'wsc_01', name: 'WSC-01 (Water Service)', unit: 'KWH', factor: 1.0, code: 'D1' },
    { id: 'laundry_new', name: 'Laundry (New Meter-02)', unit: 'KWH', factor: 1.0, code: 'D2' },
    { id: 'gate_2', name: 'Gate-2 Power', unit: 'KWH', factor: 1.0, code: 'D3' },
    { id: 'wsc_03', name: 'WSC-03 Power', unit: 'KWH', factor: 1.0, code: 'D4' },
    { id: 'guest_house_2', name: 'Guest House LT Panel 2', unit: 'KWH', factor: 1.0, code: 'D6' },
    { id: 'substation_ups_db', name: 'Substation UPS DB', unit: 'KWH', factor: 1.0, code: 'D7' },
    { id: 'main_infra_msk', name: 'MAIN INFRA MSK Temp Connection', unit: 'KWH', factor: 1.0, code: 'Temp' }
  ],
  ab_ss1: [
    { id: 'solar_carport_inc', name: 'Solar Incomer Carport', unit: 'KWH', factor: 1.0, code: 'A' },
    { id: 'ab1_incomer_1', name: 'Incomer No.01', unit: 'KWH', factor: 1.0, code: 'B' },
    { id: 'chiller_02', name: 'Chiller Plant-02', unit: 'KWH', factor: 1.0, code: 'B1' },
    { id: 'block_07_main', name: 'Block-07 Main Panel', unit: 'KWH', factor: 1.0, code: 'B2' },
    { id: 'block_06_cubical_1', name: 'Block-06 Cubical Main Panel-01', unit: 'KWH', factor: 1.0, code: 'B3' },
    { id: 'block_08_main', name: 'Block-08 Main Panel', unit: 'KWH', factor: 1.0, code: 'B4' },
    { id: 'amf_panel', name: 'AMF Panel 140KVA', unit: 'KWH', factor: 1.0, code: 'B6' },
    { id: 'block_06_cubical_2', name: 'Block-06 Cubical Main Panel-02', unit: 'KWH', factor: 1.0, code: 'B7' },
    { id: 'ab1_dg', name: 'DG', unit: 'KWH', factor: 1.0, code: 'DG' },
    { id: 'essential_lt', name: 'Essential Main LT Panel', unit: 'KWH', factor: 1.0, code: 'B6 1.1' },
    { id: 'b6_1_1_1', name: 'Block-06 Essential Main Panel', unit: 'KWH', factor: 1.0, code: 'B6 1.1.1' },
    { id: 'b6_1_1_2', name: 'External Lighting Panel-01', unit: 'KWH', factor: 1.0, code: 'B6 1.1.2' },
    { id: 'b6_1_1_3', name: 'External Lighting Panel-02', unit: 'KWH', factor: 1.0, code: 'B6 1.1.3' },
    { id: 'b6_1_1_4', name: 'Solar Carport Lighting', unit: 'KWH', factor: 1.0, code: 'B6 1.1.4' },
    { id: 'ab1_c', name: 'LT Supply Substation', unit: 'KWH', factor: 1.0, code: 'C' },
    { id: 'ab1_c1', name: 'Incomer No.02', unit: 'KWH', factor: 1.0, code: 'C1' },
    { id: 'chiller_01', name: 'Chiller Plant-01', unit: 'KWH', factor: 1.0, code: 'C2' },
    { id: 'ab1_c3', name: 'Block-07 109', unit: 'KWH', factor: 1.0, code: 'C3' },
    { id: 'ab1_c4', name: 'Block-06 Main Panel', unit: 'KWH', factor: 1.0, code: 'C4' },
    { id: 'block_09_vrf', name: 'Block-09', unit: 'KWH', factor: 1.0, code: 'C5' },
    { id: 'ab1_d', name: 'VRF Block-07', unit: 'KWH', factor: 1.0, code: 'D' },
    { id: 'ab1_d1', name: 'Incomer No.03', unit: 'KWH', factor: 1.0, code: 'D1' },
    { id: 'ab1_e', name: 'Chiller Plant-03', unit: 'KWH', factor: 1.0, code: 'E' },
    { id: 'ab1_e1', name: 'Incomer No. 04', unit: 'KWH', factor: 1.0, code: 'E1' },
    { id: 'ab1_f', name: 'Chiller 04', unit: 'KWH', factor: 1.0, code: 'F' },
    { id: 'ab1_f1', name: 'Incomer No. 05', unit: 'KWH', factor: 1.0, code: 'F1' },
    { id: 'ab1_chill5', name: 'Chiller 05', unit: 'KWH', factor: 1.0, code: 'Chiller 05' }
  ],
  ab_ss2: [
    { id: 'ab2_incomer_1', name: 'Incomer No.01', unit: 'KWH', factor: 1.0, code: 'A' },
    { id: 'block_03_main', name: 'Block-03 Main Panel', unit: 'KWH', factor: 1.0, code: 'A1' },
    { id: 'ab4_first_floor', name: 'AB4 first floor', unit: 'KWH', factor: 1.0, code: 'A2' },
    { id: 'street_light_sf3', name: 'Street Light SF-3', unit: 'KWH', factor: 1.0, code: 'A3' },
    { id: 'ab2_amf', name: 'AMF Panel', unit: 'KWH', factor: 1.0, code: 'A5' },
    { id: 'ab2_dg', name: 'DG', unit: 'KWH', factor: 1.0, code: 'DG' },
    { id: 'essential_main_ab2', name: 'Essential Main Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1' },
    { id: 'a5_1_1_1', name: 'Block-01 Essential Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.1' },
    { id: 'a5_1_1_2', name: 'Block-02 Stage Lighting Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.2' },
    { id: 'a5_1_1_3', name: 'Block 2 Essential panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.3' },
    { id: 'a5_1_1_4', name: 'Block-03 Essential Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.4' },
    { id: 'a5_1_1_5', name: 'Block-04 Essential Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.5' },
    { id: 'a5_1_1_6', name: 'Block-05 Essential Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.6' },
    { id: 'a5_1_1_7', name: 'Block-05 (102) Essential Panel', unit: 'KWH', factor: 1.0, code: 'A5.1.1.7' },
    { id: 'a5_1_1_7_1', name: 'Block-05 Essential Panel ELV', unit: 'KWH', factor: 1.0, code: 'A5.1.1.7.1' },
    { id: 'a5_1_1_9', name: 'External Lighting Feeder-01', unit: 'KWH', factor: 1.0, code: 'A5.1.1.9' },
    { id: 'a5_1_1_10', name: 'External Lighting Feeder-02', unit: 'KWH', factor: 1.0, code: 'A5.1.1.10' },
    { id: 'a5_1_1_11', name: 'LT Supply Substation', unit: 'KWH', factor: 1.0, code: 'A5.1.1.11' },
    { id: 'ab2_b', name: 'Incomer No.02', unit: 'KWH', factor: 1.0, code: 'B' },
    { id: 'ab2_b1', name: 'Block-05 Main Panel', unit: 'KWH', factor: 1.0, code: 'B1' },
    { id: 'ab2_b2', name: 'Block-04 Main Panel', unit: 'KWH', factor: 1.0, code: 'B2' },
    { id: 'ab2_b3', name: 'Shower (AB1 Water Fountain)', unit: 'KWH', factor: 1.0, code: 'B3' },
    { id: 'super_computer_amf2', name: 'Super computer AMF2', unit: 'KWH', factor: 1.0, code: 'B5' }
  ],
  wtp_ss: [
    { id: 'wtp_incomer_1', name: 'WTP Incomer No.01', unit: 'KWH', factor: 1.0, code: 'A' },
    { id: 'wtp_street_light', name: 'Street Light Panel', unit: 'KWH', factor: 1.0, code: 'A1' },
    { id: 'wtp_main_panel', name: 'WTP Main Panel', unit: 'KWH', factor: 1.0, code: 'A2' },
    { id: 'wtp_sub_db', name: 'Substation DB', unit: 'KWH', factor: 1.0, code: 'A3' },
    { id: 'sps_01', name: 'SPS-01 Water Works', unit: 'KWH', factor: 1.0, code: 'A4' },
    { id: 'wtp_incomer_2', name: 'Incomer No.02', unit: 'KWH', factor: 1.0, code: 'B' },
    { id: 'wsc_02', name: 'WSC-02 Panel', unit: 'KWH', factor: 1.0, code: 'B1' },
    { id: 'cwps', name: 'CWPS Pumping System', unit: 'KWH', factor: 1.0, code: 'B2' },
    { id: 'wtp_b3', name: 'River side Street Light Feeder', unit: 'KWH', factor: 1.0, code: 'B3' },
    { id: 'wtp_b6', name: 'GreenHouse', unit: 'KWH', factor: 1.0, code: 'B6' }
  ],
  sports_ss: [
    { id: 'sports_inc_2', name: 'MRS Incomer 2 Connection', unit: 'KWH', factor: 1.0, code: 'X1.1' },
    { id: 'sports_inc_5', name: 'MRS Incomer 5 Connection', unit: 'KWH', factor: 1.0, code: 'Y1.1' },
    { id: 'scss_ab13_out', name: 'AB 13 Outgoing HT', unit: 'KWH', factor: 1.0, code: 'AB13-OG' },
    { id: 'sports_main_tr1', name: 'Main Incomer (TR-1) S/S', unit: 'KWH', factor: 1.0, code: 'A' },
    { id: 'scss_a1', name: 'AB-13 O/G-1', unit: 'KWH', factor: 1.0, code: 'A1' },
    { id: 'scss_a2', name: 'AB-13 O/G-2', unit: 'KWH', factor: 1.0, code: 'A2' },
    { id: 'scss_ab12_out', name: 'AB 12 Outgoing HT', unit: 'KWH', factor: 1.0, code: 'AB12-OG' },
    { id: 'scss_b', name: 'Main Incomer (TR-2) S/S', unit: 'KWH', factor: 1.0, code: 'B' },
    { id: 'scss_b1', name: 'AB-10 O/G-1', unit: 'KWH', factor: 1.0, code: 'B1' },
    { id: 'scss_b2', name: 'AB-12 O/G-1', unit: 'KWH', factor: 1.0, code: 'B2' },
    { id: 'scss_b3', name: 'AB-12 O/G-2', unit: 'KWH', factor: 1.0, code: 'B3' },
    { id: 'scss_ab11_out', name: 'AB 11 Outgoing HT', unit: 'KWH', factor: 1.0, code: 'AB11-OG' },
    { id: 'scss_c', name: 'Main Incomer (TR-3) S/S', unit: 'KWH', factor: 1.0, code: 'C' },
    { id: 'scss_c1', name: 'AB-11 O/G-1', unit: 'KWH', factor: 1.0, code: 'C1' },
    { id: 'scss_c2', name: 'AB-11 O/G-2', unit: 'KWH', factor: 1.0, code: 'C2' },
    { id: 'scss_d', name: 'Outgoing HT-4', unit: 'KWH', factor: 1.0, code: 'D' },
    { id: 'football_ground', name: 'Football Ground Panel', unit: 'KWH', factor: 1.0, code: 'D1' },
    { id: 'cricket_ground', name: 'Cricket Ground Panel', unit: 'KWH', factor: 1.0, code: 'D1.1' },
    { id: 'central_arcade', name: 'Central Arcade Main LT Panel', unit: 'KWH', factor: 1.0, code: 'D2' },
    { id: 'sports_complex_lt', name: 'Sports Complex Main LT Panel', unit: 'KWH', factor: 1.0, code: 'D3' },
    { id: 'scss_mobile', name: 'mobile tower', unit: 'KWH', factor: 1.0, code: 'D4' }
  ],
  hostel_ss: [
    { id: 'hostel_inc_1', name: 'Incomer No.01 USS-1', unit: 'KWH', factor: 1.0, code: 'A' },
    { id: 'hss_a1', name: 'Chimair', unit: 'KWH', factor: 1.0, code: 'A1' },
    { id: 'hss_a2', name: 'Emiet', unit: 'KWH', factor: 1.0, code: 'A2' },
    { id: 'hostel_aibaan', name: 'Aibaan', unit: 'KWH', factor: 1.0, code: 'A3' },
    { id: 'hss_a4', name: 'Chimair (A4)', unit: 'KWH', factor: 1.0, code: 'A4' },
    { id: 'hss_a5', name: 'Emiet (A5)', unit: 'KWH', factor: 1.0, code: 'A5' },
    { id: 'hss_a6', name: 'Aibaan (A6)', unit: 'KWH', factor: 1.0, code: 'A6' },
    { id: 'hss_a7', name: 'LT Supply', unit: 'KWH', factor: 1.0, code: 'A7' },
    { id: 'hss_a8', name: 'Street Light Feeder-01 And 02', unit: 'KWH', factor: 1.0, code: 'A8' },
    { id: 'hss_a11', name: 'Nescafe Shop', unit: 'KWH', factor: 1.0, code: 'A11' },
    { id: 'hostel_inc_2', name: 'Incomer No.02 USS-4', unit: 'KWH', factor: 1.0, code: 'B' },
    { id: 'hostel_duven', name: 'Duven', unit: 'KWH', factor: 1.0, code: 'B1' },
    { id: 'hostel_firpeal', name: 'Firpeal', unit: 'KWH', factor: 1.0, code: 'B2' },
    { id: 'hostel_beauki', name: 'Beauki', unit: 'KWH', factor: 1.0, code: 'B3' },
    { id: 'hss_b4', name: 'Beauki (B4)', unit: 'KWH', factor: 1.0, code: 'B4' },
    { id: 'hss_b5', name: 'Firpal (B5)', unit: 'KWH', factor: 1.0, code: 'B5' },
    { id: 'dining_electrical', name: 'Dining Electrical Room', unit: 'KWH', factor: 1.0, code: 'D6' },
    { id: 'hss_b7', name: 'Street lighting Feeder 10 & 11', unit: 'KWH', factor: 1.0, code: 'B7' },
    { id: 'borewell_hostel', name: 'Borwell Hostel', unit: 'KWH', factor: 1.0, code: 'B10' },
    { id: 'hostel_css2', name: 'CSS-2 (Incomer 4)', unit: 'KWH', factor: 1.0, code: 'C' },
    { id: 'hss_c2', name: 'New Hostel Block-05', unit: 'KWH', factor: 1.0, code: 'C2' },
    { id: 'hss_c3', name: 'New Hostel Block-04', unit: 'KWH', factor: 1.0, code: 'C3' },
    { id: 'hss_c1', name: 'Open Air Theater (OAT)', unit: 'KWH', factor: 1.0, code: 'C1' },
    { id: 'hostel_new_mess', name: 'New Mess Panel', unit: 'KWH', factor: 1.0, code: 'C4' },
    { id: 'hss_c5', name: 'External Lightig panel', unit: 'KWH', factor: 1.0, code: 'C5' },
    { id: 'hss_d', name: 'CSS-3 (Incomer 3)', unit: 'KWH', factor: 1.0, code: 'D' },
    { id: 'hss_d1', name: 'Grikwish', unit: 'KWH', factor: 1.0, code: 'D1' },
    { id: 'hss_d2', name: 'Jurqia', unit: 'KWH', factor: 1.0, code: 'D2' },
    { id: 'hss_d3', name: 'Kyzeel', unit: 'KWH', factor: 1.0, code: 'D3' },
    { id: 'hss_d4', name: 'Lekhaag', unit: 'KWH', factor: 1.0, code: 'D4' },
    { id: 'hss_hiqom', name: 'Hiqom', unit: 'KWH', factor: 1.0, code: 'Hiqom' },
    { id: 'hss_ijokha', name: 'Ijokha', unit: 'KWH', factor: 1.0, code: 'Ijokha' }
  ],
  rp_ss: [
    { id: 'rp_incomer_1', name: 'Incomer No.01 RP', unit: 'KWH', factor: 1.0, code: 'A' },
    { id: 'rp_b1_rising_main', name: 'Substation Lightening DB', unit: 'KWH', factor: 1.0, code: 'A1' },
    { id: 'rp_b1_rm2', name: 'B1 Rising Main', unit: 'KWH', factor: 1.0, code: 'A2' },
    { id: 'rp_a3', name: 'Emergency Panel', unit: 'KWH', factor: 1.0, code: 'A3' },
    { id: 'rp_a5', name: 'UPS 100 KVA', unit: 'KWH', factor: 1.0, code: 'A5' },
    { id: 'rp_hvac_panel', name: 'HVAC Panel', unit: 'KWH', factor: 1.0, code: 'A6' },
    { id: 'rp_incomer_2', name: 'Incomer No.02', unit: 'KWH', factor: 1.0, code: 'B' },
    { id: 'rp_b1_fire', name: 'Fire Fighting Pump room', unit: 'KWH', factor: 1.0, code: 'B1' },
    { id: 'rp_b2_spare', name: 'Spare (D Block Ground floor panel)', unit: 'KWH', factor: 1.0, code: 'B2' },
    { id: 'rp_b3_street', name: 'Street Light Panel', unit: 'KWH', factor: 1.0, code: 'B3' },
    { id: 'rp_c_inc3', name: 'Incomer No.03', unit: 'KWH', factor: 1.0, code: 'C' },
    { id: 'rp_d_block_lt', name: 'Research Park D Block LT Panel', unit: 'KWH', factor: 1.0, code: 'C3' },
    { id: 'rp_namtech_vrv', name: 'NAMTECH VRV Connection', unit: 'KWH', factor: 1.0, code: 'Connection' }
  ],
  shops: [
    { id: 'just_chill_cafe', name: 'Just Chill Café', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'amul_parlour', name: 'Amul parlour', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'krupa_store', name: 'Krupa General (Provisional Store)', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'tea_post', name: 'Tea Post', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'south_point_food', name: 'South Point', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'mahavir_food', name: 'Mahavir Healthy food', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'atul_bakery', name: 'N Root Enterprise (Atul Backery)', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'jk_enterprise', name: 'JK Enterprise (Grocery Shop)', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'midas_touch', name: 'Midas Touch- Family Salon', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'nescafe_shop', name: 'Nescafe', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'goodness_naira', name: 'Goodness Naira', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'go_insta', name: 'Go insta Café', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'new_dawat', name: 'New Dawat H-hostel', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'h_hostel_exhaust', name: 'H hostel shops Exhaust System', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'wending_ijokha', name: 'Wending machine Ijokha', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'wending_h_hostel', name: 'Wending machine H-hostel', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'canera_bank', name: 'Canera Bank', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'post_office_1', name: 'Post office-1', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'post_office_2', name: 'Post office -2', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'brahmani_108', name: 'Brahmani Veg Solution 108', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'brahmani_109', name: 'Brahmani Veg Solution 109', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'pooja_stationary', name: 'Pooja Stationary', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'neev_shop', name: 'Neev Shop Handcraft', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'short_circuit', name: 'Short Circuit', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'safety_laundry_1', name: 'Safety laundry (Central Arcade)', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'safety_laundry_2', name: 'Safety laundry [new]', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'german_place', name: 'German Place restaurant', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'apollo_pharmacy', name: 'Apollo Pharmacy', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'apollo_ac', name: 'Apollo Pharmacy AC', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'maruthi_xerox', name: 'Maruthi Xerox and Stationery', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'city_mall', name: 'City mall', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'hall_1_2', name: 'HALL 1 & 2', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'neev_hall', name: 'Neev Hall 8', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'madurai_chat', name: 'Madurai Chat & More', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'mr_sandwich', name: 'Mr. Sandwich', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'mr_sandwich_exh', name: 'Mr. Sandwich exhaust system', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'sangita_sales', name: 'Sangita Sales Sports Shop', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'degree_cafe_ab1', name: '2 Degree Café Academic Block-01', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'degree_cafe_ab4', name: '2 Degree Café Academic Block-04', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'wending_ab5', name: 'Wending machine AB-5', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'nescafe_ab11', name: 'Nescafe AB11', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'hunger_game', name: 'Hunger game Academic Block-8 3 phase', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'laundry_old', name: 'Laundry (Old Meter-01)', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'samyak_juice', name: 'Samyak Juice', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'indus_tower', name: 'Indus Tower Sports complex', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'jio_tower', name: 'Jio Tower', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'research_cafe', name: 'Research park Café', unit: 'KWH', factor: 1.0, code: 'Shop' },
    { id: 'vs_fast_food', name: 'VS Fast Food', unit: 'KWH', factor: 1.0, code: 'Shop' }
  ],
  tp: [
    { id: 'sewage_treatment_plant', name: 'Sewage Treatment Plant (STP)', unit: 'KWH', factor: 1.0, code: 'STP' },
    { id: 'recycle_water_pumping', name: 'Recycle Water Pumping Station (RWPS)', unit: 'KWH', factor: 1.0, code: 'RWPS' },
    { id: 'water_servising_academic', name: 'Water Servicing Centre-Academic', unit: 'KWH', factor: 1.0, code: 'WSC-1' }
  ],
  uncategorised: [
    { id: 'glob_construction', name: 'Glob Construction temp power (CPWD) Old Borewell', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'swastik_elec_1', name: 'Swastik Electero tech 1st floor Research park', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'swastik_elec_2', name: 'Swastik Electero tech 1st floor Research park [New Meter]', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'shayno_1', name: 'Shayno ConstructionSS-02 Near AB-01 SF-3', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'shayno_2', name: 'Shayno Construction Near Aibaan/WTP', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'shayno_3', name: 'Shayno Construction Jalmandap', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'new_stp_const', name: 'Meter for New STP Construction', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'khurana_1', name: 'Khurana Near SPS-01', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'khurana_2', name: 'Khurana Near Amphitheatre', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'khurana_3', name: 'MS KHURANA NEW CABIN', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'khurana_4', name: 'MS KHURANA NEW Hostel', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'tirupati_const', name: 'New Housing Tirupati construction', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'raunak_india', name: 'Raunak india HVAC Plant', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'fire_weld_3ph', name: 'Near Fire building Welding works National games 3-Phase', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'fire_weld_1ph', name: 'Near Fire building Welding works National games 1-phase', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'on_road_dining_1', name: 'On road dining to Housing 1', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'on_road_dining_2', name: 'On road dining to Housing 2', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'new_hockey', name: 'New Hockey field Near dining (OLD) M/s Globe', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'mohanram_store', name: 'Mohanram Jogaram Store', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'ascent_store', name: 'Ascent Elecrification Store (Not eligible for billing)', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'main_infra_temp_colony', name: 'Main Infra Temp. Connection near colony', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'main_infra_jyoti', name: 'Main Infra New construction (Jyoti)', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'hog_const', name: 'HOG Construction (Road construction CPWD)', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'bl_infra', name: 'B.L. Infra New Housing Construction (Borewell HB3) Temporary', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'ck_const', name: 'C.K. Construction New Hostel', unit: 'KWH', factor: 1.0, code: 'Temp' },
    { id: 'guest_house_1_un', name: 'Guest House LT Panel 1', unit: 'KWH', factor: 1.0, code: 'C5' },
    { id: 'guest_house_2_un', name: 'Guest House LT Panel 2', unit: 'KWH', factor: 1.0, code: 'D6' },
    { id: 'main_infra_msk_un', name: 'MAIN INFRA MSK Temp Connection', unit: 'KWH', factor: 1.0, code: 'Temp' }
  ],
  solar: [
    { id: 'solar_aibaan', name: 'Aibaan Hostel Solar (25KW)', unit: 'KWH', factor: 1.0, code: 'Sol-A' },
    { id: 'solar_beauki', name: 'Beauki Hostel Solar (15KW)', unit: 'KWH', factor: 1.0, code: 'Sol-B' },
    { id: 'solar_chimair', name: 'Chimair Hostel Solar (15KW)', unit: 'KWH', factor: 1.0, code: 'Sol-C' },
    { id: 'solar_duven', name: 'Duven Hostel Solar', unit: 'KWH', factor: 1.0, code: 'Sol-D' },
    { id: 'solar_emiet', name: 'Emiet Hostel Solar', unit: 'KWH', factor: 1.0, code: 'Sol-E' },
    { id: 'solar_firpeal', name: 'Firpeal Hostel Solar', unit: 'KWH', factor: 1.0, code: 'Sol-F' },
    { id: 'solar_ab1', name: 'Academic Block-01 Solar (25KW)', unit: 'KWH', factor: 1.0, code: 'Sol-AB1' },
    { id: 'solar_ab2', name: 'Academic Block-02 Solar (25KW)', unit: 'KWH', factor: 1.0, code: 'Sol-AB2' },
    { id: 'solar_ab3', name: 'Academic Block-03 Solar', unit: 'KWH', factor: 1.0, code: 'Sol-AB3' },
    { id: 'solar_ab4', name: 'Academic Block-04 ( 88.4 kW )', unit: 'KWH', factor: 1.0, code: 'Sol-AB4' },
    { id: 'solar_ab5', name: 'Academic Block-05', unit: 'KWH', factor: 1.0, code: 'Sol-AB5' },
    { id: 'solar_ab6', name: 'Academic Block-06', unit: 'KWH', factor: 1.0, code: 'Sol-AB6' },
    { id: 'solar_car_parking', name: 'Solar Car Parking Inverters (192.4 kW)', unit: 'KWH', factor: 1.0, code: 'Sol-CP' },
    { id: 'solar_inv_01', name: 'Inverter-01', unit: 'KWH', factor: 1.0, code: 'Inv-01' },
    { id: 'solar_inv_02', name: 'Inverter-02', unit: 'KWH', factor: 1.0, code: 'Inv-02' },
    { id: 'solar_inv_03', name: 'Inverter-03', unit: 'KWH', factor: 1.0, code: 'Inv-03' },
    { id: 'solar_inv_04', name: 'Inverter-04', unit: 'KWH', factor: 1.0, code: 'Inv-04' },
    { id: 'solar_inv_05', name: 'Inverter-05', unit: 'KWH', factor: 1.0, code: 'Inv-05' },
    { id: 'solar_inv_06', name: 'Inverter-06', unit: 'KWH', factor: 1.0, code: 'Inv-06' },
    { id: 'solar_inv_07', name: 'Inverter-07', unit: 'KWH', factor: 1.0, code: 'Inv-07' },
    { id: 'solar_inv_08', name: 'Inverter-08', unit: 'KWH', factor: 1.0, code: 'Inv-08' },
    { id: 'solar_inv_12', name: 'Inverter-12', unit: 'KWH', factor: 1.0, code: 'Inv-12' }
  ]
};

// EXHAUSTIVE REAL EXCEL READINGS - STRICT MAPPING REQUIREMENT
const RAW_READINGS_MAP = {
  // HT.csv & New HT.csv & Torrent HT.csv
  'torrent_meter': [55009240, 55390630, 55802080, 56209650, 56730830, 57338090, 57990490, null],
  'ht_panel_1': [46601400, 47075206, 47588500, 48103071, 48744611, 49509899, null, null],
  'ht_panel_2': [24510010, 24823450, 25150900, 25489000, 25892100, 26231010, null, null],
  'ht_out_02': [6110.55, 6281.155, 6462.651, 6631.8784, 6838.6, 7072.31, null, null],
  'ht_out_03': [51455.208, 52099.01, 52362, 52686.076, 53072.34, 53537.21, null, null],
  'ht_out_04': [27524.392, 27524, 27524, 27651.136, 27858.96, 28161.28, null, null],
  'ht_out_05': [3226.62, 3299.482, 3364.756, 3424.272, null, null, null, null],
  'ht_out_06': [0.32, 91.88, 606.953, 717.86, 819.47, 111.72, null, null],

  // MRS SS / MIS (MRS.csv)
  'incomer_1': [2847714, 2878600, 2910766, 2938982, 2975708, 3020247, 3089376, null],
  'sps_02': [71537, 72085, 72663, 73172, 73800, 74405, 74589, null],
  'street_light_panel': [920586, 926252, 934379, 941701, 949684, 958022, 968560, null],
  'academic_borewell': [709545, 714511, 721326, 725043, 729941, 736364, 746342, null],
  'substation_db': [23135, 23319, 23497, 23717, 24490, 25385, 26405, null],
  'guest_house_1': [1182874, 1201455, 1219800, 1238400, 1256900, 1275200, 1293600, null],
  'incomer_2': [2382579, 2412803, 2441010, 2471200, 2501500, 2532100, 2562400, null],
  'wsc_01': [1245624, 1256583, 1267500, 1278100, 1289300, 1300200, 1311100, null],
  'laundry_new': [237094, 237694, 238310, 238910, 239550, 240110, 240680, null],
  'gate_2': [62728, 63048, 63350, 63660, 63980, 64280, 64590, null],
  'wsc_03': [436219, 438687, 441200, 443800, 446350, 448900, 451450, null],
  'guest_house_2': [396875, 411163, 424900, 439100, 452900, 467200, 481500, null],
  'substation_ups_db': [3946, 4491, 5010, 5490, 5990, 6450, 6910, null],
  'main_infra_msk': [21751, 21751, 21751, 21751, 21751, 21751, 21751, null],

  // AB SS1 (ABSS_01.csv)
  'solar_carport_inc': [1416335, 1432447, 1450505, 1467114, 1488120, 1509952, 1531915, null],
  'ab1_incomer_1': [11751084, 11844592, 11872834, 11889470, 11967406, 12064194, 12208610, null],
  'chiller_02': [8696822, 8757553, 8817844, 8888645, 8944249, 9006276, 9119022, null],
  'block_07_main': [110484, 114305, 119376, 123804, 128734, 134090, 138109, null],
  'block_06_cubical_1': [675200, 683039, 688363, 693444, 698224, 703112, 708304, null],
  'block_08_main': [194100, 198771, 201335, 203893, 206300, 208756, 211244, null],
  'amf_panel': [2202500, 2217508, 2229595, 2240951, 2252119, 2263402, 2275116, null],
  'block_06_cubical_2': [355800, 363212, 369468, 375101, 380481, 385892, 391215, null],
  'ab1_dg': [153.7, 153.7, 153.7, 154.8, 154.8, 155.2, 155.2, null],
  'essential_lt': [2183417, 2212081, 2240344, 2265954, 2293524, 2321734, 2349846, null],
  'b6_1_1_1': [646575, 671423, 696164, 718620, 742567, 767285, 791555, null],
  'b6_1_1_2': [4857, 5712, 6425, 7018, 7660, 8214, 8754, null],
  'b6_1_1_3': [8868, 10027, 11007, 11850, 12875, 14047, 15213, null],
  'b6_1_1_4': [63543, 64828, 66062, 67104, 68178, 69158, 70100, null],
  'ab1_c': [12604, 12759, 12861, 12999, 13164, 13264, 13364, null],
  'ab1_c1': [11847171, 11943737, 12087173, 12211952, 12341005, 12472909, 12599020, null],
  'chiller_01': [8714512, 8784512, 8849285, 8914619, 8979313, 9046271, 9152204, null],
  'ab1_c3': [null, 267626, 267913, 268213, 268478, 268674, 269004, null],
  'ab1_c4': [null, 201889, 211140, 219481, 228104, 236901, 245318, null],
  'block_09_vrf': [null, 92284, 97737, 101831, 106037, 110291, 113944, null],
  'ab1_d': [null, 8049780, 8054450, 8056280, 8058410, 8059630, 8062530, null],
  'ab1_d1': [null, 5068400, 5081000, 5092100, 5105200, 5117300, 5130700, null],
  'ab1_e': [null, 4874620, 4880140, 4887260, 4893110, 4899530, 4905830, null],
  'ab1_e1': [null, 2243430, 2253320, 2262100, 2270080, 2277830, 2284950, null],
  'ab1_f': [null, 2239230, 2243850, 2248550, 2253330, 2257950, 2263050, null],
  'ab1_f1': [null, 2365230, 2372420, 2378820, 2384660, 2390160, 2396160, null],
  'ab1_chill5': [null, 1492040, 1499160, 1506450, 1513220, 1519780, 1526430, null],

  // AB SS2 (ABSS_02.csv)
  'ab2_incomer_1': [9280566, 9405346, 9524048, 9637529, 9764331, 9896994, 10030001, null],
  'block_03_main': [1008264, 1015344, 1022221, 1029244, 1037488, 1045676, 1054711, null],
  'ab4_first_floor': [2955, 2955, 2955, 2955, 2955, 2955, 2955, null], 
  'street_light_sf3': [187994, 194090, 199142, 203797, 208115, 211951, 215497, null],
  'ab2_amf': [9296246, 9431866, 9567367, 3365.02, 173063, 321191, 468934, null],
  'ab2_dg': [8883, 8883, 8934, 9133, 9133, 9178, null, null],
  'essential_main_ab2': [9334286, 9446222, 9557078, 9659525, 9774277, 9895559, 10017561, null],
  'a5_1_1_1': [490983, 499205, 505776, 513015, 521422, 530884, 537875, null],
  'a5_1_1_2': [0, 0, 0, 0, 0, 0, 0, null],
  'a5_1_1_3': [8792, 8792, 8792, 8792, 8792, 8792, 8792, null],
  'a5_1_1_4': [176965, 178351, 179737, 181232, 182755, 184288, 185810, null],
  'a5_1_1_5': [49774, 51203, 52367, 53648, 55060, 56501, 57731, null],
  'a5_1_1_6': [596230, 608824, 621021, 631776, 643265, 654271, 664977, null],
  'a5_1_1_7': [888293, 899149, 908998, 918341, 928377, 938565, 948496, null],
  'a5_1_1_7_1': [627957, 636306, 643806, 650630, 658097, 665679, 672688, null],
  'a5_1_1_9': [43224, 43632, 44026, 44365, 44754, 45145, 45508, null],
  'a5_1_1_10': [54996, 55437, 55854, 56214, 56637, 57070, 57476, null],
  'a5_1_1_11': [37002, 37233, 37470, 37684, 37946, 38199, 38435, null],
  'ab2_b': [10142742, 10243452, 10344073, 10444390, 10543666, 10642142, 10741480, null],
  'ab2_b1': [3389219, 3411470, 3433604, 3455589, 3477382, 3498863, 3520846, null],
  'ab2_b2': [2656463, 2673891, 2691238, 2708307, 2725283, 2742095, 2758998, null],
  'ab2_b3': [2992, 3073, 3144, 3217, 3290, 3362, 3433, null],
  'super_computer_amf2': [3077032, 3139336, 3201400, 3269200, 3338100, 3409200, 3479100, null],

  // WTP SS (WTPSS.csv)
  'wtp_incomer_1': [1183891, 1196531, 1210228, 1222448, 1236900, 1250350, 1263958, null],
  'wtp_street_light': [296183, 298682, 301848, 304389, 307822, 311650, 315110, null],
  'wtp_main_panel': [797592, 803447, 809550, 815690, 823481, 831336, 839166, null],
  'wtp_sub_db': [32320, 32444, 32552, 32670, 32963, 33199, 33568, null],
  'sps_01': [281433, 284442, 287100.6, 289493, 292051, 294821, 297455, null],
  'wtp_incomer_2': [681128, 686203, 691476, 696014, 700955, 705882, 710924, null],
  'wsc_02': [355140, 357580, 360775, 363412, 366205, 369014, 372109, null],
  'cwps': [188633, 190254, 192002, 193450, 195103, 196881, 198563, null],
  'wtp_b3': [34108, 35236, 36371, 37648, 39023, 40411, 41822, null],
  'wtp_b6': [null, 28, 1298, 1875, 3214, 4018, 4852, null],

  // SCSS (SCSS.csv)
  'sports_inc_2': [5388000, 5560700, 5742400, 5910400, 6119100, 6353300, 6604300, null],
  'sports_inc_5': [344860, 344860, 344860, 344860, 344860, 344860, 344860, null], 
  'scss_ab13_out': [1842610, 1922970, 2007700, 2081010, 2168040, 2260290, 2359000, null],
  'sports_main_tr1': [1766810, 1845060, 1927520, 2002200, 2086920, 2176850, 2273180, null],
  'scss_a1': [1488850, 1564380, 1646960, 1720890, 1808340, 1895720, 1993150, null],
  'scss_a2': [86733, 86733, 86733, 86733, 86733, 86733, 86733, null],
  'scss_ab12_out': [573170, 613520, 654570, 681700, 724600, 769110, 793480, null],
  'scss_b': [532828, 571465, 608821, 642450, 683311, null, null, null],
  'scss_b1': [null, null, null, null, null, null, null, null],
  'scss_b2': [null, null, null, null, null, null, null, null],
  'scss_b3': [16071, 18701, null, null, null, null, null, null],
  'scss_ab11_out': [120084, 120084, null, null, null, null, null, null],
  'scss_c': [322978, 340215, null, null, null, null, null, null],
  'scss_c1': [603230, 655780, null, null, null, null, null, null],
  'scss_c2': [498438, 549020, null, null, null, null, null, null],
  'scss_d': [361804, 377317, null, null, null, null, null, null],
  'football_ground': [264027, 268457, 272887, 277209, 281665, 285901, 290111, null],
  'cricket_ground': [14686, 14819, 14952, 15088, 15214, 15350, 15481, null],
  'central_arcade': [948946, 960923, 971764, 983104, 994801, 1005113, 1016480, null],
  'sports_complex_lt': [1200000, 1210000, 1221000, 1230480, 1241103, 1251892, 1262400, null],
  'scss_mobile': [36534, null, null, null, null, null, null, null],

  // Hostel Substaion (HSS.csv)
  'hostel_inc_1': [2737470, 2768760, 2812620, 2850470, 2889680, 2929850, 2968530, null],
  'hss_a1': [351144, 355610, 362615, 368420, 374443, 380866, 385775, null],
  'hss_a2': [705701, 716102, 725267, 732543, 742441, 754233, 767157, null],
  'hostel_aibaan': [466854, 472397, 478592, 484152, 490250, 496423, 502745, null],
  'hss_a4': [317743, 321054, 325843, 329757, null, null, null, null],
  'hss_a5': [null, null, 529980, null, null, null, null, null],
  'hss_a6': [null, null, 599450, null, null, null, null, null],
  'hss_a7': [null, null, 42026, null, null, null, null, null],
  'hss_a8': [null, null, 30548, null, null, null, null, null],
  'hss_a11': [null, null, 740, null, null, null, null, null],
  'hostel_inc_2': [2645570, 2679710, 2725600, 2768660, 2817740, 2863770, 2886030, null],
  'hostel_duven': [314935, 318956, 322921, 326639, 330716, 335183, 339283, null],
  'hostel_firpeal': [486675, 491799, 499445, 506009, 513017, 520532, 525508, null],
  'hostel_beauki': [301527, 304793, 308284, 311578, 315639, 319831, 323470, null],
  'hss_b4': [474271, 479198, 485297, 490869, 497704, 504688, 510217, null],
  'hss_b5': [430825, 436311, 443094, 450353, null, null, null, null],
  'dining_electrical': [436311, 443094, 447914, 452100, 457800, 463500, 469200, null],
  'hss_b7': [309377, 314211, null, null, null, null, null, null],
  'borewell_hostel': [51993, 55413, 58220, 61400, 64900, 68400, 71900, null],
  'hostel_css2': [4306045, 4378646, 4430045, 4492100, 4554200, 4618200, 4682000, null],
  'hss_c2': [null, null, null, null, null, null, null, null],
  'hss_c3': [null, null, null, null, null, null, null, null],
  'hss_c1': [35072, 35985, null, null, null, null, null, null],
  'hostel_new_mess': [1568022, 1597345, 1618022, 1639100, 1661200, 1684100, 1706900, null],
  'hss_c5': [96757, 98635, null, null, null, null, null, null],
  'hss_d': [3008235, 3078371, null, null, null, null, null, null],
  'hss_d1': [489501, 500103, null, null, null, null, null, null],
  'hss_d2': [674447, 695615, null, null, null, null, null, null],
  'hss_d3': [1220546, 1243465, null, null, null, null, null, null],
  'hss_d4': [834866, 850592, null, null, null, null, null, null],
  'hss_hiqom': [null, null, null, null, null, null, null, null],
  'hss_ijokha': [null, null, null, null, null, null, null, null],

  // Research Park SS (RPSS.csv)
  'rp_incomer_1': [2782590, 2834710, 2879320, 2936400, 3014280, 3104110, 3214810, null],
  'rp_b1_rising_main': [96294, 98155, 99969, 101449, 103105, 104708, 106136, null],
  'rp_b1_rm2': [1067610, 1100100, 1130610, 1162600, 1199840, 1239620, 1285490, null],
  'rp_a3': [5558, 5675, 5793, 5904, 6024, 6139, 6266, null],
  'rp_a5': [313294, 319201, null, null, null, null, null, null],
  'rp_hvac_panel': [117892, 124894, 131804, 138112, 144510, 150912, 157214, null],
  'rp_incomer_2': [707989, 708189, 708311, 708455, 708611, 708819, 709012, null],
  'rp_b1_fire': [12858, 13165, 13426, 13745, 14011, 14210, 14450, null],
  'rp_b2_spare': [null, null, null, null, null, null, null, null],
  'rp_b3_street': [11301, 12222, 13123, null, null, null, null, null],
  'rp_c_inc3': [null, null, null, null, null, null, null, null],
  'rp_d_block_lt': [30640, 56785, 80411, 102910, 124119, 145920, 167310, null],
  'rp_namtech_vrv': [120752, 121776, 122819, 123891, 124911, 125910, 126934, null],

  // Shops (Shops.csv)
  'just_chill_cafe': [null, 90745, 91027, 91360, 91684, 92053, 92431, null],
  'amul_parlour': [64201, 64743, 65249, 65870, 66752, 67534, 68327, null],
  'krupa_store': [4580, 4595, 4611, 4631, 4681, 4740, 4806, null],
  'tea_post': [27647, 27901, 28160, 28398, 28648, 28901, 29156, null],
  'south_point_food': [12938, 13034, 13134, 13254, 13363, 13363, 13431, null],
  'mahavir_food': [61393, 61795, 62141, 62538, 63166, 63892, 64511, null],
  'atul_bakery': [49784, 50130, 50462, 50824, 51368, 52140, 52914, null],
  'jk_enterprise': [33373, 33816, 34241, 34746, 35308, 35848, 36398, null],
  'midas_touch': [36965, 37248, 37535, 37841, 38198, 38555, 38891, null],
  'nescafe_shop': [2279, 2291, 2304, 2314, 2329, 2341, 2341, null],
  'goodness_naira': [15415, 15617, 15814, 16035, 16301, 16584, 16869, null],
  'go_insta': [19344, 19572, 19808, 20044, 20303, 20562, 20822, null],
  'new_dawat': [979, 979, 979, 979, 979, 979, 979, null],
  'h_hostel_exhaust': [12390, 12390, 12390, 12390, 12390, 12390, 12390, null],
  'wending_ijokha': [3637, 3693, 3754, 3816, 3890, 3968, 4048, null],
  'wending_h_hostel': [9202, 9292, 9382, 9472, 9582, 9692, 9802, null],
  'canera_bank': [108789, 109436, 110065, 110759, 111624, 112521, 113426, null],
  'post_office_1': [null, null, null, null, null, null, null, null],
  'post_office_2': [null, null, null, null, null, null, null, null],
  'brahmani_108': [null, null, null, null, null, null, null, null],
  'brahmani_109': [null, null, null, null, null, null, null, null],
  'pooja_stationary': [null, null, null, null, null, null, null, null],
  'neev_shop': [null, null, null, null, null, null, null, null],
  'short_circuit': [null, null, null, null, null, null, null, null],
  'safety_laundry_1': [null, null, null, null, null, null, null, null],
  'safety_laundry_2': [null, null, null, null, null, null, null, null],
  'german_place': [null, null, null, null, null, null, null, null],
  'apollo_pharmacy': [null, null, 104414, 105656, 106980, 108250, 109500, null],
  'apollo_ac': [null, null, null, null, null, null, null, null],
  'maruthi_xerox': [12210, 12310, 12410, 12412, 12412, 12412, 12412, null],
  'city_mall': [null, null, null, null, null, null, null, null],
  'hall_1_2': [null, null, null, null, null, null, null, null],
  'neev_hall': [null, null, null, null, null, null, null, null],
  'madurai_chat': [null, null, null, null, null, null, null, null],
  'mr_sandwich': [null, 298, 303.21, 315, 325, 338, 349, null],
  'mr_sandwich_exh': [null, 0, 12.11, 97.37, 114, 129, 187, null],
  'sangita_sales': [23, 23, 23, 23, 23, 23, 23, null],
  'degree_cafe_ab1': [97833, 99527, 1222, 2773, 4712, 6648, 8407, null],
  'degree_cafe_ab4': [13109, 13436, 13767, 14049, 14245, 14347, 14546, null],
  'wending_ab5': [4896, 5048, 5193, 5348, 5588, 5877, 6210, null],
  'nescafe_ab11': [null, 0, 480, 2, 850, 1830, 2858, null],
  'hunger_game': [null, null, null, null, null, null, null, null],
  'laundry_old': [null, null, null, null, null, null, null, null],
  'samyak_juice': [null, null, null, null, null, null, null, null],
  'indus_tower': [null, null, null, null, null, null, null, null],
  'jio_tower': [null, null, null, null, null, null, null, null],
  'research_cafe': [null, null, null, null, null, null, null, null],
  'vs_fast_food': [null, null, null, null, null, null, null, null],

  // Treatment Plants (TP.csv)
  'sewage_treatment_plant': [335460, 337593, 340133, 342838, 345810, 348327, 352091, null],
  'recycle_water_pumping': [300320, 303969, 307440, 311405, 315695, 319375, 325068, null],
  'water_servising_academic': [338645, 340360, 342017, 343919, 346908, 350515, 355040, null],

  // Uncategorised (Uncategorised.csv)
  'glob_construction': [14884, 14969, 15045, 15146.8, 15270, 15407.8, 15536, null],
  'swastik_elec_1': [null, null, null, null, null, null, null, null],
  'swastik_elec_2': [null, null, null, null, null, null, null, null],
  'shayno_1': [null, null, null, null, null, null, null, null],
  'shayno_2': [null, null, null, null, null, null, null, null],
  'shayno_3': [null, null, null, null, null, null, null, null],
  'new_stp_const': [null, null, null, null, null, null, null, null],
  'khurana_1': [null, null, null, null, null, null, null, null],
  'khurana_2': [null, null, null, null, null, null, null, null],
  'khurana_3': [null, null, null, null, null, null, null, null],
  'khurana_4': [null, null, null, null, null, null, null, null],
  'tirupati_const': [null, null, null, null, null, null, null, null],
  'raunak_india': [null, null, null, null, null, null, null, null],
  'fire_weld_3ph': [null, null, null, null, null, null, null, null],
  'fire_weld_1ph': [null, null, null, null, null, null, null, null],
  'on_road_dining_1': [null, null, null, null, null, null, null, null],
  'on_road_dining_2': [null, null, null, null, null, null, null, null],
  'new_hockey': [null, null, null, null, null, null, null, null],
  'mohanram_store': [null, null, null, null, null, null, null, null],
  'ascent_store': [null, null, null, null, null, null, null, null],
  'main_infra_temp_colony': [null, 879.7, 879, 879, 1089, null, null, null],
  'main_infra_jyoti': [null, 208.4, 208, 208, 218, null, null, null],
  'hog_const': [null, null, null, null, null, null, null, null],
  'bl_infra': [null, null, null, null, null, null, null, null],
  'ck_const': [null, null, null, null, null, null, null, null],
  'guest_house_1_un': [1182874, 1201455, 1219800, 1238400, 1256900, 1275200, 1293600, null],
  'guest_house_2_un': [396875, 411163, 424900, 439100, 452900, 467200, 481500, null],
  'main_infra_msk_un': [21751, 21751, 21751, 21751, 21751, 21751, 21751, null],

  // Solar (Solar.csv)
  'solar_aibaan': [93900, 96939, 100043, 102843, 106651, 110668, 114247, null],
  'solar_beauki': [125385, 127171, 128985, 130611, 132851, 135190, 137513, null],
  'solar_chimair': [124752, 126502, 128269, 129841, 132038, 134341, 136621, null],
  'solar_duven': [228263, 230157, 232090, 233789, 236108, 238513, 240872, null],
  'solar_emiet': [360988, 363718, 366501, 369176, 372929, 376875, 380769, null],
  'solar_firpeal': [257178, 260124, 263146, 265897, 269623, 273499, 277393, null],
  'solar_ab1': [169111, 171988, 173106, 175959, 179821, 183738, 187759, null],
  'solar_ab2': [102971, 105861, 108721, 111376, 114537, 118237, 121942, null],
  'solar_ab3': [33571, 36454, 2845, 8417, 11874, 15366, 18885, null], 
  'solar_ab4': [21500, 23835, 1986, 5752, 8038, 9046, null, null],
  'solar_ab5': [null, null, null, null, null, null, null, null],
  'solar_ab6': [null, null, null, null, null, null, null, null],
  'solar_car_parking': [224948, 227818, 230688, 233558, 236428, 239320, 242200, null],
  'solar_inv_01': [21496, null, null, null, null, null, null, null],
  'solar_inv_02': [25201, null, null, null, null, null, null, null],
  'solar_inv_03': [70700, null, null, null, null, null, null, null],
  'solar_inv_04': [30008, null, null, null, null, null, null, null],
  'solar_inv_05': [null, null, null, null, null, null, null, null],
  'solar_inv_06': [18789, null, null, null, null, null, null, null],
  'solar_inv_07': [15320, null, null, null, null, null, null, null],
  'solar_inv_08': [21362, null, null, null, null, null, null, null],
  'solar_inv_12': [null, null, null, null, null, null, null, null]
};

// DIRECT EXCEL SHEET RECORDS MATCHING TRANSPOSED V2
const generateExcelDataLogs = () => {
  const dates = ['2025-12-01', '2026-01-01', '2026-02-01', '2026-03-01', '2026-04-01', '2026-05-01', '2026-06-01', '2026-07-01'];
  
  const records = [];
  let currentId = 1;

  Object.entries(INITIAL_METERS).forEach(([subId, meters]) => {
    meters.forEach((meter) => {
      const readingsList = RAW_READINGS_MAP[meter.id] || [null, null, null, null, null, null, null, null];
      const subSheet = INITIAL_SUBSTATIONS.find(s => s.id === subId)?.sheet || 'Unknown.csv';
      
      dates.forEach((dateStr, index) => {
        const curReading = readingsList[index];
        let calculatedCU = null;
        let formulaUsed = 'N/A';

        if (index > 0) {
          const prevReading = readingsList[index - 1];
          if (curReading === null || prevReading === null) {
            calculatedCU = null; 
            formulaUsed = 'Skipped (Null Value)';
          } else {
            const difference = curReading - prevReading;
            
            if (difference < 0) {
              calculatedCU = curReading * meter.factor; 
              formulaUsed = `${curReading} * ${meter.factor} (Rollover)`;
            } else {
              calculatedCU = difference * meter.factor;
              formulaUsed = `(${curReading} - ${prevReading}) * ${meter.factor}`;
            }
          }
        } else {
          if (curReading !== null) {
            calculatedCU = 0; 
            formulaUsed = 'Baseline established';
          } else {
            formulaUsed = 'Skipped (Null Value)';
          }
        }

        records.push({
          id: currentId++,
          date: dateStr,
          substationId: subId,
          sheetName: subSheet,
          meterId: meter.id,
          meterName: meter.name,
          cellRef: `Sheet: ${subSheet}, Row/Meter: ${meter.name}, Col: ${dateStr}`,
          reading: curReading,
          formula: formulaUsed,
          consumption: calculatedCU !== null ? Math.round(calculatedCU) : null,
          enteredBy: 'System Migrator',
          status: 'Verified Excel'
        });
      });
    });
  });

  return records;
};

// RECALCULATE CONSUMPTIONS DYNAMICALLY AFTER A READING EDIT/DELETE
const recalculateMeterReadings = (currentReadings, meterId, meterFactor) => {
  // Deep copy the relevant records to maintain pure state updates and avoid mutation
  const meterRecords = currentReadings
    .filter(r => r.meterId === meterId)
    .map(r => ({ ...r }))
    .sort((a,b) => a.date.localeCompare(b.date));
    
  const otherRecords = currentReadings.filter(r => r.meterId !== meterId);
  
  for(let i = 0; i < meterRecords.length; i++) {
      if (i === 0) {
          meterRecords[i].consumption = meterRecords[i].reading !== null ? 0 : null;
          meterRecords[i].formula = meterRecords[i].reading !== null ? 'Baseline established' : 'Skipped (Null Value)';
      } else {
          const prev = meterRecords[i-1].reading;
          const curr = meterRecords[i].reading;
          if (prev === null || curr === null) {
              meterRecords[i].consumption = null;
              meterRecords[i].formula = 'Skipped (Null Value)';
          } else {
              const diff = curr - prev;
              if (diff < 0) {
                  meterRecords[i].consumption = curr * meterFactor;
                  meterRecords[i].formula = `${curr} * ${meterFactor} (Rollover)`;
              } else {
                  meterRecords[i].consumption = diff * meterFactor;
                  meterRecords[i].formula = `(${curr} - ${prev}) * ${meterFactor}`;
              }
          }
      }
  }
  return [...otherRecords, ...meterRecords];
};

const TARIFF_RATE_INR = 7.5; // Standard tariff index rate

export default function App() {
  
  // --- STATE INITIALIZATION WITH LOCAL STORAGE PERSISTENCE ---
  const [readings, setReadings] = useState(() => {
    try {
      const saved = localStorage.getItem('entrack_readings');
      return saved ? JSON.parse(saved) : generateExcelDataLogs();
    } catch (e) { return generateExcelDataLogs(); }
  });

  const [substations, setSubstations] = useState(() => {
    try {
      const saved = localStorage.getItem('entrack_substations');
      return saved ? JSON.parse(saved) : INITIAL_SUBSTATIONS;
    } catch (e) { return INITIAL_SUBSTATIONS; }
  });

  const [metersMap, setMetersMap] = useState(() => {
    try {
      const saved = localStorage.getItem('entrack_meters');
      return saved ? JSON.parse(saved) : INITIAL_METERS;
    } catch (e) { return INITIAL_METERS; }
  });

  const [tariffRate, setTariffRate] = useState(() => {
    try {
      const saved = localStorage.getItem('entrack_tariff');
      return saved ? JSON.parse(saved) : TARIFF_RATE_INR;
    } catch (e) { return TARIFF_RATE_INR; }
  });

  // Effect syncs to keep local storage updated robustly
  useEffect(() => { localStorage.setItem('entrack_readings', JSON.stringify(readings)); }, [readings]);
  useEffect(() => { localStorage.setItem('entrack_substations', JSON.stringify(substations)); }, [substations]);
  useEffect(() => { localStorage.setItem('entrack_meters', JSON.stringify(metersMap)); }, [metersMap]);
  useEffect(() => { localStorage.setItem('entrack_tariff', JSON.stringify(tariffRate)); }, [tariffRate]);

  const [activeTab, setActiveTab] = useState('dashboard'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubstationFilter, setSelectedSubstationFilter] = useState('All Locations');
  const [globalMonthFilter, setGlobalMonthFilter] = useState('All Months');

  // Accordion lists states
  const [expandedSubstations, setExpandedSubstations] = useState({ 'mrs_rec': true });
  const [expandedMeters, setExpandedMeters] = useState({});

  // Single-Footer Bulk Form States
  const [bulkEntryDate, setBulkEntryDate] = useState('2026-08-01');
  const [bulkEnteredBy, setBulkEnteredBy] = useState('Admin Operator');
  const [bulkReadingsMap, setBulkReadingsMap] = useState({}); 
  const [bulkFormSuccess, setBulkFormSuccess] = useState(false);

  // --- EXPORT & SEARCH STATES ---
  const [isExporting, setIsExporting] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  
  // --- SETTINGS FORM SUCCESS ---
  const [settingsSaved, setSettingsSaved] = useState(false);

  // --- STANDARDIZED CONFIRMATION MODAL ---
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null,
    confirmText: 'Delete'
  });

  const openConfirmModal = (title, message, onConfirm, confirmText = 'Delete') => {
    setConfirmModal({ isOpen: true, title, message, onConfirm, confirmText });
  };

  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, title: '', message: '', onConfirm: null, confirmText: 'Delete' });
  };

  // --- SEARCH LOGIC ---
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return { substations: [], meters: [] };
    const q = searchQuery.toLowerCase();
    const matchedSubs = substations.filter(s => s.name?.toLowerCase().includes(q));
    const matchedMeters = [];
    substations.forEach(sub => {
      const meters = metersMap[sub.id] || [];
      meters.forEach(m => {
        if (m.name?.toLowerCase().includes(q) || (m.code && m.code.toLowerCase().includes(q))) {
          matchedMeters.push({ ...m, subId: sub.id, subName: sub.name });
        }
      });
    });
    return { substations: matchedSubs, meters: matchedMeters };
  }, [searchQuery, substations, metersMap]);

  // --- LOCATION MANAGEMENT FUNCTIONS (in Hierarchy Explorer) ---
  const [addingSubstation, setAddingSubstation] = useState(false);
  const [newSubForm, setNewSubForm] = useState({ name: '', category: 'General' });
  const [editingLocId, setEditingLocId] = useState(null);
  const [editSubName, setEditSubName] = useState('');

  // --- METER MANAGEMENT FUNCTIONS (in Hierarchy Explorer) ---
  const [editingMeterId, setEditingMeterId] = useState(null);
  const [editMeterForm, setEditMeterForm] = useState({ name: '', code: '', factor: 1.0 });
  const [addingMeterToSub, setAddingMeterToSub] = useState(null);
  const [newMeterForm, setNewMeterForm] = useState({ name: '', code: '', factor: 1.0 });

  // --- READING EDIT MANAGEMENT (in Hierarchy Explorer) ---
  const [editingReadingId, setEditingReadingId] = useState(null);
  const [editingReadingVal, setEditingReadingVal] = useState('');

  // Global Timestamp Updater
  const touchSubstationTimestamp = (subId) => {
    setSubstations(subs => subs.map(s => s.id === subId ? { ...s, lastUpdated: getFormattedTimestamp() } : s));
  };

  const startEditReading = (rec) => {
    setEditingReadingId(rec.id);
    setEditingReadingVal(rec.reading !== null ? rec.reading : '');
  };

  const saveEditReading = (rec) => {
    const valNum = editingReadingVal === '' ? null : parseFloat(editingReadingVal);
    
    setReadings(prevReadings => {
      const updatedReadings = prevReadings.map(r => r.id === rec.id ? { ...r, reading: valNum } : r);
      const meterConf = Object.values(metersMap).flat().find(m => m.id === rec.meterId);
      const factor = meterConf ? meterConf.factor : 1.0;
      return recalculateMeterReadings(updatedReadings, rec.meterId, factor);
    });
    
    setEditingReadingId(null);
    touchSubstationTimestamp(rec.substationId);
  };

  const confirmDeleteReading = (rec) => {
    openConfirmModal(
      "Delete Record", 
      "Are you sure you want to permanently delete this record? This action cannot be undone and may affect historical data.", 
      () => {
        setReadings(prevReadings => {
          const updatedReadings = prevReadings.filter(r => r.id !== rec.id);
          const meterConf = Object.values(metersMap).flat().find(m => m.id === rec.meterId);
          const factor = meterConf ? meterConf.factor : 1.0;
          return recalculateMeterReadings(updatedReadings, rec.meterId, factor);
        });
        touchSubstationTimestamp(rec.substationId);
        closeConfirmModal();
      }
    );
  };

  const saveNewSubstation = () => {
    if (!newSubForm.name.trim()) return;
    const newId = newSubForm.name.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now().toString().slice(-4);
    if (substations.find(s => s.id === newId)) return alert('Location already exists.');
    
    setSubstations(prev => [...prev, {
      id: newId,
      name: newSubForm.name,
      icon: 'Activity',
      category: newSubForm.category,
      sheet: 'Custom Entry',
      lastUpdated: getFormattedTimestamp()
    }]);
    setMetersMap(prev => ({ ...prev, [newId]: [] }));
    setAddingSubstation(false);
    setNewSubForm({ name: '', category: 'General' });
  };

  const startEditingLoc = (sub) => {
    setEditingLocId(sub.id);
    setEditSubName(sub.name);
  };

  const saveEditLoc = (id) => {
    setSubstations(prev => prev.map(s => s.id === id ? { ...s, name: editSubName, lastUpdated: getFormattedTimestamp() } : s));
    setEditingLocId(null);
  };

  const deleteSubstation = (id) => {
    openConfirmModal(
      "Delete Substation",
      "Are you sure you want to permanently delete this entire substation location? This action cannot be undone and will remove all associated meters and historical readings.",
      () => {
        setSubstations(prev => prev.filter(s => s.id !== id));
        setMetersMap(prev => {
          const newMap = { ...prev };
          delete newMap[id];
          return newMap;
        });
        setReadings(prev => prev.filter(r => r.substationId !== id));
        closeConfirmModal();
      }
    );
  };

  const handleDeleteMeter = (subId, meterId) => {
    openConfirmModal(
      "Delete Meter",
      "Are you sure you want to permanently delete this meter? This action cannot be undone and will remove all associated historical data.",
      () => {
        setMetersMap(prev => ({
          ...prev,
          [subId]: prev[subId].filter(m => m.id !== meterId)
        }));
        setReadings(prev => prev.filter(r => r.meterId !== meterId));
        touchSubstationTimestamp(subId);
        closeConfirmModal();
      }
    );
  };

  const startEditingMeter = (meter) => {
    setEditingMeterId(meter.id);
    setEditMeterForm({ name: meter.name, code: meter.code, factor: meter.factor });
  };

  const saveEditMeter = (subId, meterId) => {
    setMetersMap(prev => ({
      ...prev,
      [subId]: prev[subId].map(m => m.id === meterId ? { ...m, ...editMeterForm } : m)
    }));
    setEditingMeterId(null);
    touchSubstationTimestamp(subId);
  };

  const saveNewMeter = (subId) => {
    if (!newMeterForm.name.trim()) return;
    const newId = newMeterForm.name.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now().toString().slice(-4);
    setMetersMap(prev => ({
      ...prev,
      [subId]: [...(prev[subId] || []), {
        id: newId,
        name: newMeterForm.name,
        code: newMeterForm.code || 'N/A',
        factor: parseFloat(newMeterForm.factor) || 1.0,
        unit: 'KWH'
      }]
    }));
    setAddingMeterToSub(null);
    setNewMeterForm({ name: '', code: '', factor: 1.0 });
    touchSubstationTimestamp(subId);
  };

  // Retrieve unique sorted timeline months list
  const uniqueMonths = useMemo(() => {
    const months = new Set(readings.map(r => r.date));
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [readings]);

  // Track latest readings for each meter to compute bulk calculations dynamically
  const latestMeterReadingsMap = useMemo(() => {
    const map = {};
    readings.forEach(rec => {
      if (rec.reading !== null && (!map[rec.meterId] || rec.date > map[rec.meterId].date)) {
        map[rec.meterId] = rec;
      }
    });
    return map;
  }, [readings]);

  // Handle manual update in bulk form
  const handleBulkReadingChange = (meterId, value) => {
    setBulkReadingsMap(prev => ({
      ...prev,
      [meterId]: value
    }));
  };

  const handleBulkSubmit = (e) => {
    e.preventDefault();
    let validationFailed = false;
    let modifiedSubstations = new Set();
    let newRecords = [];

    substations.forEach(sub => {
      const meters = metersMap[sub.id] || [];
      meters.forEach(meter => {
        const valStr = bulkReadingsMap[meter.id];
        if (valStr !== undefined && valStr.trim() !== '') {
          const valNum = parseFloat(valStr);
          if (isNaN(valNum) || valNum < 0) {
            alert(`Error: Invalid reading value entered for meter: ${meter.name}`);
            validationFailed = true;
            return;
          }

          newRecords.push({
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            date: bulkEntryDate,
            substationId: sub.id,
            sheetName: sub.sheet || 'Custom',
            meterId: meter.id,
            meterName: meter.name,
            cellRef: `Sheet: ${sub.sheet || 'Custom'}, Row/Meter: ${meter.name}, Col: ${bulkEntryDate}`,
            reading: valNum,
            formula: `Pending Calculation...`,
            consumption: null,
            enteredBy: bulkEnteredBy,
            status: 'System Input'
          });
          modifiedSubstations.add(sub.id);
        }
      });
    });

    if (validationFailed) return;

    if (newRecords.length === 0) {
      alert("Please enter at least one new meter reading value to log.");
      return;
    }

    setReadings(prev => {
      let updatedReadings = [...prev, ...newRecords];
      // Recalculate each touched meter to strictly maintain chronological state integrity
      const uniqueTouchedMeters = [...new Set(newRecords.map(r => r.meterId))];
      uniqueTouchedMeters.forEach(mId => {
         const meterConf = Object.values(metersMap).flat().find(m => m.id === mId);
         const factor = meterConf ? meterConf.factor : 1.0;
         updatedReadings = recalculateMeterReadings(updatedReadings, mId, factor);
      });
      return updatedReadings;
    });

    setBulkFormSuccess(true);
    setBulkReadingsMap({});
    
    modifiedSubstations.forEach(subId => touchSubstationTimestamp(subId));

    setTimeout(() => {
      setBulkFormSuccess(false);
    }, 4000);
  };

  const toggleSubstation = (id) => {
    setExpandedSubstations(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMeter = (id) => {
    setExpandedMeters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // --- KPI STATISTICS COMPUTATIONS ---
  const stats = useMemo(() => {
    const filtered = readings.filter(r => {
      const matchesMonth = globalMonthFilter === 'All Months' || r.date === globalMonthFilter;
      const matchesLocation = selectedSubstationFilter === 'All Locations' || r.substationId === selectedSubstationFilter;
      return matchesMonth && matchesLocation && r.consumption !== null;
    });

    const totalPowerConsummed = filtered
      .filter(r => r.substationId !== 'solar')
      .reduce((sum, r) => sum + r.consumption, 0);

    const totalSolarGenerated = filtered
      .filter(r => r.substationId === 'solar')
      .reduce((sum, r) => sum + r.consumption, 0);

    const netPowerConsumed = Math.max(0, totalPowerConsummed - totalSolarGenerated);
    const estCostINR = netPowerConsumed * tariffRate;
    const carbonSavedKg = totalSolarGenerated * 0.82; 

    return {
      totalConsumption: totalPowerConsummed,
      solarGeneration: totalSolarGenerated,
      netConsumption: netPowerConsumed,
      estimatedCost: estCostINR,
      carbonSaved: carbonSavedKg,
      activeMetersCount: Object.values(metersMap).flat().length
    };
  }, [readings, globalMonthFilter, selectedSubstationFilter, tariffRate, metersMap]);

  // --- SUBSTATION CONSUMPTION BREAKDOWN ---
  const substationBreakdown = useMemo(() => {
    const filtered = readings.filter(r => {
      const matchesMonth = globalMonthFilter === 'All Months' || r.date === globalMonthFilter;
      const matchesLocation = selectedSubstationFilter === 'All Locations' || r.substationId === selectedSubstationFilter;
      return matchesMonth && matchesLocation && r.consumption !== null;
    });

    const result = {};
    substations.forEach(sub => {
      result[sub.id] = {
        name: sub.name,
        consumption: 0,
        bg: sub.id === 'solar' ? 'bg-amber-500' : 'bg-indigo-600'
      };
    });

    filtered.forEach(r => {
      if (result[r.substationId]) {
        result[r.substationId].consumption += r.consumption;
      }
    });

    return Object.entries(result).map(([id, val]) => ({ id, ...val }));
  }, [readings, globalMonthFilter, selectedSubstationFilter, substations]);

  // --- MONTHLY TRENDS ARRAY FOR CHART ---
  const monthlyTrends = useMemo(() => {
    const trendMap = {};
    uniqueMonths.forEach(m => {
      trendMap[m] = { month: m, total: 0, solar: 0 };
    });

    readings.forEach(r => {
      if (trendMap[r.date] && r.consumption !== null) {
        if (selectedSubstationFilter === 'All Locations' || r.substationId === selectedSubstationFilter) {
          if (r.substationId === 'solar') {
            trendMap[r.date].solar += r.consumption;
          } else {
            trendMap[r.date].total += r.consumption;
          }
        }
      }
    });

    return Object.values(trendMap).reverse();
  }, [readings, uniqueMonths, selectedSubstationFilter]);

  const exportToCSV = () => {
    const headers = ['Date,Substation ID,Meter Name,Meter Reading (rdg),Calculated Consumption (cu),Status,Entered By,Cell Reference,Formula Used\n'];
    const rows = readings.map(r => {
      const sub = substations.find(s => s.id === r.substationId)?.name || r.substationId;
      const rdgVal = r.reading !== null ? r.reading : '';
      const cuVal = r.consumption !== null ? r.consumption : '';
      return `"${r.date}","${sub}","${(r.meterName||'').replace(/"/g, '""')}",${rdgVal},${cuVal},"${r.status}","${(r.enteredBy||'').replace(/"/g, '""')}","${r.cellRef}","${r.formula}"`;
    });
    
    const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows.join('\n')).join('');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `EnTrack_Energy_Accounting_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportXLSX = async () => {
    setIsExporting(true);
    try {
      if (!window.XLSX) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      const XLSX = window.XLSX;
      const wb = XLSX.utils.book_new();

      const monthHeaders = uniqueMonths.map(m => {
        const date = new Date(m);
        return date.toLocaleString('default', { month: 'long', year: 'numeric' });
      });

      let totalRecordsExported = 0;

      substations.forEach(sub => {
        const meters = metersMap[sub.id] || [];
        const sheetData = [];
        
        sheetData.push(["Location", "Meter Name", ...monthHeaders]);

        meters.forEach(meter => {
          const row = [sub.name, meter.name];
          uniqueMonths.forEach(month => {
            const rec = readings.find(r => r.meterId === meter.id && r.date === month);
            if (rec && rec.reading !== null) {
              row.push(rec.reading);
              totalRecordsExported++;
            } else {
              row.push("");
            }
          });
          sheetData.push(row);
        });

        const ws = XLSX.utils.aoa_to_sheet(sheetData);
        const safeSheetName = sub.name.substring(0, 31).replace(/[\\/?*[\]:]/g, '_');
        XLSX.utils.book_append_sheet(wb, ws, safeSheetName);
      });

      const infoData = [
        ["Export Metadata & Audit Information"],
        [],
        ["Export Date", new Date().toLocaleDateString()],
        ["Export Time", new Date().toLocaleTimeString()],
        ["Total Substations", substations.length],
        ["Total Locations", substations.length],
        ["Total Meters", Object.values(metersMap).flat().length],
        ["Total Verified Records Exported", totalRecordsExported]
      ];
      
      const wsInfo = XLSX.utils.aoa_to_sheet(infoData);
      wsInfo['!cols'] = [{wch: 30}, {wch: 25}];
      XLSX.utils.book_append_sheet(wb, wsInfo, "Export Information");

      XLSX.writeFile(wb, "Energy_Meter_Readings_Export.xlsx");
    } catch (err) {
      console.error("Strict XLSX Generation Error:", err);
      alert("Failed to export XLSX. Check your network connection to load the export library.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* GLOBAL CONFIRMATION MODAL OVERLAY */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-slideDown">
            <div className="p-6">
              <div className="flex items-center gap-3 text-rose-600 mb-4">
                <AlertTriangle className="h-6 w-6" />
                <h3 className="text-xl font-black text-slate-900">{confirmModal.title}</h3>
              </div>
              <p className="text-sm font-medium text-slate-600 leading-relaxed">
                {confirmModal.message}
              </p>
            </div>
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeConfirmModal}
                className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className="px-4 py-2 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors shadow-sm"
              >
                {confirmModal.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER BAR */}
      <header className="bg-slate-900 text-white border-b border-slate-800 shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl text-slate-900 shadow-md bg-gradient-to-br from-emerald-400 to-teal-500">
              <Zap className="h-6 w-6 font-bold" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
                EnTrack 
              </h1>
              <p className="text-xs text-slate-400 font-medium">IIT Gandhinagar Campus Energy Management</p>
            </div>
          </div>

          {/* GLOBAL TAB NAVIGATOR */}
          <nav className="flex flex-wrap justify-center bg-slate-800 p-1 rounded-xl shadow-inner border border-slate-700/50 gap-1">
            <button 
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'}`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
            <button 
              type="button"
              onClick={() => setActiveTab('explorer')}
              className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${activeTab === 'explorer' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'}`}
            >
              <ChevronDown className="h-4 w-4" />
              <span>Hierarchy Explorer</span>
            </button>
            <button 
              type="button"
              onClick={() => setActiveTab('entry')}
              className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${activeTab === 'entry' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'}`}
            >
              <Plus className="h-4 w-4" />
              <span>Enter Readings</span>
            </button>
            <button 
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'}`}
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>
      </header>

      {/* SYSTEM SUBHEADER CONTROLS */}
      <div className="bg-white border-b border-slate-200 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-500" />
              <span className="text-sm font-semibold text-slate-600">Period:</span>
              <select 
                value={globalMonthFilter} 
                onChange={(e) => setGlobalMonthFilter(e.target.value)}
                className="text-sm font-bold bg-slate-100 border-none rounded-lg py-1 px-3 focus:ring-2 focus:ring-indigo-500 text-indigo-700"
              >
                <option value="All Months">All History (Accumulated)</option>
                {uniqueMonths.map(m => (
                  <option key={m} value={m}>
                    {new Date(m).toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-500" />
              <span className="text-sm font-semibold text-slate-600">Substation:</span>
              <select 
                value={selectedSubstationFilter} 
                onChange={(e) => setSelectedSubstationFilter(e.target.value)}
                className="text-sm font-bold bg-slate-100 border-none rounded-lg py-1 px-3 focus:ring-2 focus:ring-indigo-500 text-indigo-700 max-w-xs"
              >
                <option value="All Locations">All Locations</option>
                {substations.map(sub => (
                  <option key={sub.id} value={sub.id}>{sub.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto relative">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search locations, meters..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchDropdown(true);
                }}
                onFocus={() => setShowSearchDropdown(true)}
                onBlur={() => setTimeout(() => setShowSearchDropdown(false), 200)}
                className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
              
              {showSearchDropdown && searchQuery.trim() !== '' && (
                <div className="absolute top-full mt-2 w-full max-h-96 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-xl z-50 flex flex-col">
                  {searchResults.substations.length === 0 && searchResults.meters.length === 0 ? (
                    <div className="p-4 text-sm text-slate-500 text-center">No Results Found</div>
                  ) : (
                    <>
                      {searchResults.substations.length > 0 && (
                        <div className="p-2 border-b border-slate-100">
                          <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1 px-2">Locations</div>
                          {searchResults.substations.map(sub => (
                            <button 
                              key={sub.id}
                              type="button"
                              className="w-full text-left px-2 py-1.5 hover:bg-indigo-50 rounded-md text-sm font-semibold text-slate-700 transition-colors"
                              onMouseDown={() => {
                                setActiveTab('explorer');
                                setExpandedSubstations(prev => ({ ...prev, [sub.id]: true }));
                                setSearchQuery('');
                                setShowSearchDropdown(false);
                              }}
                            >
                              {sub.name}
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.meters.length > 0 && (
                        <div className="p-2">
                          <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1 px-2">Meters</div>
                          {searchResults.meters.map(meter => (
                            <button 
                              key={meter.id}
                              type="button"
                              className="w-full text-left px-2 py-1.5 hover:bg-indigo-50 rounded-md transition-colors"
                              onMouseDown={() => {
                                setActiveTab('explorer');
                                setExpandedSubstations(prev => ({ ...prev, [meter.subId]: true }));
                                setExpandedMeters(prev => ({ ...prev, [meter.id]: true }));
                                setSearchQuery('');
                                setShowSearchDropdown(false);
                              }}
                            >
                              <div className="text-sm font-semibold text-slate-700">{meter.name}</div>
                              <div className="text-xs text-slate-400">{meter.subName}</div>
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT WRAPPER */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* --- VIEW 1: INTERACTIVE ANALYTICS DASHBOARD --- */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* KPI METRICS ROW */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Aggregate Consumption</p>
                  <h3 className="text-2xl font-black text-slate-900 mt-2">
                    {stats.totalConsumption.toLocaleString()} <span className="text-sm font-medium text-slate-500">kWh</span>
                  </h3>
                  <div className="flex items-center gap-1 mt-2 text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full w-fit">
                    <Activity className="h-3 w-3" />
                    <span>Pure Grid Load</span>
                  </div>
                </div>
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                  <Zap className="h-6 w-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Solar Offset Generation</p>
                  <h3 className="text-2xl font-black text-amber-600 mt-2">
                    {stats.solarGeneration.toLocaleString()} <span className="text-sm font-medium text-slate-500">kWh</span>
                  </h3>
                  <div className="flex items-center gap-1 mt-2 text-xs text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-full w-fit">
                    <Sun className="h-3 w-3" />
                    <span>{stats.totalConsumption ? Math.round((stats.solarGeneration / stats.totalConsumption) * 100) : 0}% Offset</span>
                  </div>
                </div>
                <div className="p-3 bg-amber-50 rounded-xl text-amber-500">
                  <Sun className="h-6 w-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Estimated Net Cost</p>
                  <h3 className="text-2xl font-black text-emerald-600 mt-2">
                    ₹{Math.round(stats.estimatedCost).toLocaleString()}
                  </h3>
                  <div className="flex items-center gap-1 mt-2 text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full w-fit">
                    <DollarSign className="h-3 w-3" />
                    <span>at ₹{tariffRate}/unit</span>
                  </div>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 tracking-wider uppercase">Carbon Footprint Saved</p>
                  <h3 className="text-2xl font-black text-teal-600 mt-2">
                    {Math.round(stats.carbonSaved).toLocaleString()} <span className="text-sm font-medium text-slate-500">kg CO₂</span>
                  </h3>
                  <div className="flex items-center gap-1 mt-2 text-xs text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-full w-fit">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Eco-friendly Initiative</span>
                  </div>
                </div>
                <div className="p-3 bg-teal-50 rounded-xl text-teal-500">
                  <Sun className="h-6 w-6" />
                </div>
              </div>

            </div>

            {/* CHARTS CONTAINER GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* PRIMARY ENERGY CONSUMPTION TREND */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900">Aggregate Monthly Consumption Trends</h4>
                    <p className="text-xs text-slate-400 mt-1">Comparing External Utility Grid Power (kWh) & Solar production</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-bold">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-indigo-600 inline-block"></span>
                      <span>Grid</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded bg-amber-500 inline-block"></span>
                      <span>Solar</span>
                    </div>
                  </div>
                </div>

                {/* ADVANCED SVG CHART */}
                <div className="h-64 flex items-end justify-between px-2 pt-4 relative">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40 border-b border-slate-150">
                    <div className="border-t border-dashed border-slate-200 w-full h-0"></div>
                    <div className="border-t border-dashed border-slate-200 w-full h-0"></div>
                    <div className="border-t border-dashed border-slate-200 w-full h-0"></div>
                    <div className="border-t border-dashed border-slate-200 w-full h-0"></div>
                  </div>

                  {monthlyTrends.map((data, idx) => {
                    const maxVal = Math.max(...monthlyTrends.map(d => d.total + d.solar));
                    const totalHeight = maxVal ? (data.total / maxVal) * 80 : 0;
                    const solarHeight = maxVal ? (data.solar / maxVal) * 80 : 0;

                    return (
                      <div key={idx} className="flex flex-col items-center flex-1 group z-10">
                        {/* Tooltip */}
                        <div className="absolute top-0 transform -translate-y-6 bg-slate-900 text-white text-xxs font-semibold px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                          <p className="font-bold text-indigo-400">Grid: {data.total.toLocaleString()} kWh</p>
                          <p className="font-bold text-amber-400">Solar: {data.solar.toLocaleString()} kWh</p>
                        </div>
                        
                        {/* Double Bar Visualizer */}
                        <div className="w-full flex justify-center items-end gap-1 h-48">
                          {/* Grid Bar */}
                          <div 
                            style={{ height: `${totalHeight}%` }} 
                            className="w-4 sm:w-6 bg-gradient-to-t from-indigo-700 to-indigo-500 rounded-t-md hover:brightness-110 transition-all shadow-xs"
                          ></div>
                          {/* Solar Bar */}
                          <div 
                            style={{ height: `${solarHeight}%` }} 
                            className="w-4 sm:w-6 bg-gradient-to-t from-amber-500 to-amber-300 rounded-t-md hover:brightness-110 transition-all shadow-xs"
                          ></div>
                        </div>

                        {/* Month Label */}
                        <p className="text-xs font-semibold text-slate-500 mt-3">
                          {new Date(data.month).toLocaleString('default', { month: 'short' })}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DISTRIBUTION OF ENERGY DEMAND */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
                <h4 className="text-base font-extrabold text-slate-900 mb-2">Substation Consumption Matrix</h4>
                <p className="text-xs text-slate-400 mb-6">Percentage share of total consumption on selected timeline</p>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {substationBreakdown
                    .filter(sub => sub.consumption > 0)
                    .sort((a, b) => b.consumption - a.consumption)
                    .map((sub, idx) => {
                      const totalDemand = substationBreakdown.reduce((sum, s) => sum + s.consumption, 0);
                      const percent = totalDemand ? Math.round((sub.consumption / totalDemand) * 100) : 0;

                      return (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-700 truncate max-w-[200px]" title={sub.name}>{sub.name}</span>
                            <span className="font-black text-slate-900 whitespace-nowrap">
                              {sub.consumption.toLocaleString()} kWh ({percent}%)
                            </span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div 
                              style={{ width: `${percent}%` }}
                              className={`h-full rounded-full ${sub.bg}`}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* --- VIEW 2: HIERARCHICAL DROPDOWN SUBSTATION EXPLORER --- */}
        {activeTab === 'explorer' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Substation Hierarchy & Monthly Breakdown</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Explore and manage campus utility architecture. Edit/delete substations, meters, and monthly readings directly inline.
                </p>
              </div>
              <button 
                type="button"
                onClick={() => setAddingSubstation(true)}
                className="flex items-center gap-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-lg shadow-sm transition-colors whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                Add Substation
              </button>
            </div>

            {addingSubstation && (
              <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-200 shadow-sm animate-slideDown">
                <h4 className="text-sm font-extrabold text-indigo-900 mb-3 flex items-center gap-1.5">
                  <Plus className="h-4 w-4" /> Register New Substation / Location
                </h4>
                <div className="flex flex-col sm:flex-row items-end gap-4">
                  <div className="flex-1 w-full sm:max-w-xs">
                    <label className="block text-xxs font-black text-indigo-700 uppercase tracking-widest mb-1.5">Location Name</label>
                    <input 
                      type="text"
                      value={newSubForm.name}
                      onChange={(e) => setNewSubForm({ ...newSubForm, name: e.target.value })}
                      placeholder="e.g. New IT Block"
                      className="w-full text-sm font-bold bg-white border border-indigo-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="w-full sm:w-48">
                    <label className="block text-xxs font-black text-indigo-700 uppercase tracking-widest mb-1.5">Category</label>
                    <select 
                      value={newSubForm.category}
                      onChange={(e) => setNewSubForm({ ...newSubForm, category: e.target.value })}
                      className="w-full text-sm font-bold bg-white border border-indigo-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Academic">Academic</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Utility">Utility</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Sports">Sports</option>
                      <option value="Research">Research</option>
                      <option value="Solar">Solar</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                    <button type="button" onClick={saveNewSubstation} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2 px-5 rounded-lg transition-colors shadow-sm">Save</button>
                    <button type="button" onClick={() => setAddingSubstation(false)} className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-sm py-2 px-5 rounded-lg transition-colors shadow-sm">Cancel</button>
                  </div>
                </div>
              </div>
            )}

            {/* NESTED ACCORDION VIEW */}
            <div className="space-y-4">
              {substations
                .filter(sub => selectedSubstationFilter === 'All Locations' || sub.id === selectedSubstationFilter)
                .map((sub) => {
                  const subMeters = metersMap[sub.id] || [];
                  const filteredMeters = subMeters.filter(m => 
                    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    sub.name.toLowerCase().includes(searchQuery.toLowerCase())
                  );

                  if (searchQuery && filteredMeters.length === 0) return null;

                  const isExpanded = expandedSubstations[sub.id];

                  return (
                    <div key={sub.id} className="bg-white rounded-xl shadow-xs border border-slate-200/80 overflow-hidden">
                      
                      {/* LEVEL 1: SUBSTATION HEADER */}
                      <div className="w-full px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 border-b border-slate-150 gap-4">
                        <div className="flex items-center gap-3">
                          {sub.id === 'solar' ? (
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg shrink-0">
                              <Sun className="h-5 w-5 animate-spin-slow" />
                            </div>
                          ) : (
                            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                              <Activity className="h-5 w-5" />
                            </div>
                          )}
                          <div className="text-left w-full">
                            {editingLocId === sub.id ? (
                              <div className="flex items-center gap-2 mt-1">
                                <input 
                                  type="text" 
                                  value={editSubName}
                                  onChange={(e) => setEditSubName(e.target.value)}
                                  className="font-bold border border-indigo-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                <button type="button" onClick={() => saveEditLoc(sub.id)} className="text-emerald-600 hover:bg-emerald-50 p-1 rounded transition-colors" title="Save"><CheckCircle2 className="h-5 w-5" /></button>
                                <button type="button" onClick={() => setEditingLocId(null)} className="text-slate-400 hover:bg-slate-100 p-1 rounded transition-colors" title="Cancel"><XCircle className="h-5 w-5" /></button>
                              </div>
                            ) : (
                              <h4 className="font-extrabold text-slate-800 text-sm md:text-base">{sub.name}</h4>
                            )}
                            <p className="text-xxs font-bold uppercase text-slate-400 mt-0.5 tracking-wider">{sub.category} • {subMeters.length} Active Meters</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                          <div className="flex items-center gap-1.5 text-slate-400 bg-white border border-slate-200 px-2 py-1 rounded shadow-sm" title="Last Updated">
                            <Clock className="h-3 w-3" />
                            <span className="text-[10px] font-bold tracking-wider">{sub.lastUpdated}</span>
                          </div>
                          
                          <div className="flex items-center gap-1.5">
                            {!editingLocId && (
                              <>
                                <button type="button" onClick={() => startEditingLoc(sub)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors" title="Edit Substation"><Edit2 className="h-4 w-4" /></button>
                                <button type="button" onClick={() => deleteSubstation(sub.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors" title="Delete Substation"><Trash2 className="h-4 w-4" /></button>
                              </>
                            )}
                            <button type="button" onClick={() => toggleSubstation(sub.id)} className="p-1.5 text-slate-500 hover:bg-slate-200 rounded transition-colors ml-2">
                              {isExpanded ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* LEVEL 2: EXPANDED METERS LIST */}
                      {isExpanded && (
                        <div className="divide-y divide-slate-100 bg-white">
                          {filteredMeters.length === 0 ? (
                            <div className="p-4 text-xs font-semibold text-slate-400 text-center">
                              No meters found matching your search.
                            </div>
                          ) : (
                            filteredMeters.map((meter) => {
                              const isMeterHistoryExpanded = expandedMeters[meter.id];
                              const meterHistory = readings
                                .filter(r => r.meterId === meter.id)
                                .sort((a, b) => b.date.localeCompare(a.date));

                              return (
                                <div key={meter.id} className="p-4 hover:bg-slate-50/50 transition-colors">
                                  
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    {editingMeterId === meter.id ? (
                                      <div className="flex flex-col sm:flex-row gap-2 w-full">
                                        <input 
                                          type="text" 
                                          value={editMeterForm.name} 
                                          onChange={(e) => setEditMeterForm({ ...editMeterForm, name: e.target.value })} 
                                          className="border border-indigo-200 px-3 py-1.5 text-sm rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                                          placeholder="Meter Name" 
                                        />
                                        <input 
                                          type="text" 
                                          value={editMeterForm.code} 
                                          onChange={(e) => setEditMeterForm({ ...editMeterForm, code: e.target.value })} 
                                          className="border border-indigo-200 px-3 py-1.5 text-sm rounded-lg w-full sm:w-32 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                                          placeholder="Code ID" 
                                        />
                                        <input 
                                          type="number" 
                                          step="0.1" 
                                          value={editMeterForm.factor} 
                                          onChange={(e) => setEditMeterForm({ ...editMeterForm, factor: parseFloat(e.target.value) || 1 })} 
                                          className="border border-indigo-200 px-3 py-1.5 text-sm rounded-lg w-full sm:w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                                          placeholder="Factor" 
                                        />
                                        <div className="flex gap-2">
                                          <button type="button" onClick={() => saveEditMeter(sub.id, meter.id)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-colors">Save</button>
                                          <button type="button" onClick={() => setEditingMeterId(null)} className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors">Cancel</button>
                                        </div>
                                      </div>
                                    ) : (
                                      <>
                                        <div className="flex items-start gap-2">
                                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
                                          <div>
                                            <h5 className="font-bold text-slate-800 text-sm">{meter.name}</h5>
                                            <div className="flex items-center gap-2 mt-0.5">
                                              <span className="text-xxs font-bold text-slate-400 px-1.5 py-0.5 bg-slate-100 rounded">Code: {meter.code}</span>
                                              {meter.factor > 1 && (
                                                <span className="text-xxs font-bold text-amber-600 px-1.5 py-0.5 bg-amber-50 rounded">Multiplier: x{meter.factor}</span>
                                              )}
                                            </div>
                                          </div>
                                        </div>

                                        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                                          <button 
                                            type="button"
                                            onClick={() => {
                                              setActiveTab('entry');
                                              setTimeout(() => {
                                                const el = document.getElementById(`bulk-input-${meter.id}`);
                                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                              }, 200);
                                            }}
                                            className="flex items-center gap-1 px-2.5 py-1 text-xxs font-extrabold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
                                            title="Log reading for this meter"
                                          >
                                            <Plus className="h-3 w-3" />
                                            <span>Log New</span>
                                          </button>

                                          <button 
                                            type="button"
                                            onClick={() => toggleMeter(meter.id)}
                                            className="flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-md shadow-xs transition-colors"
                                          >
                                            <span>Monthly History</span>
                                            {isMeterHistoryExpanded ? (
                                              <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                                            ) : (
                                              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                                            )}
                                          </button>

                                          <button 
                                            type="button"
                                            onClick={() => startEditingMeter(meter)}
                                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                                            title="Edit Meter"
                                          >
                                            <Edit2 className="h-4 w-4" />
                                          </button>

                                          <button 
                                            type="button"
                                            onClick={() => handleDeleteMeter(sub.id, meter.id)}
                                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                                            title="Delete Meter"
                                          >
                                            <Trash2 className="h-4 w-4" />
                                          </button>
                                        </div>
                                      </>
                                    )}
                                  </div>

                                  {/* LEVEL 3: DETAILED MONTH DROPDOWN WITH DIRECT EDIT/DELETE */}
                                  {isMeterHistoryExpanded && !editingMeterId && (
                                    <div className="mt-4 ml-3 p-3 bg-slate-50 rounded-xl border border-slate-150/80 space-y-2 animate-fadeIn">
                                      
                                      {meterHistory.length === 0 ? (
                                        <p className="text-xxs font-bold text-slate-400 text-center py-2">No historical logged readings located for this meter.</p>
                                      ) : (
                                        <div className="overflow-x-auto">
                                          <table className="w-full text-left text-xs font-semibold">
                                            <thead>
                                              <tr className="border-b border-slate-200 text-slate-400 text-xxs font-black tracking-widest uppercase">
                                                <th className="pb-2">Month Period</th>
                                                <th className="pb-2 text-right">Meter Reading (rdg)</th>
                                                <th className="pb-2 text-right">Unit Consumption (cu)</th>
                                                <th className="pb-2 text-right">Est. Cost (₹)</th>
                                                <th className="pb-2 text-center">Trend Status</th>
                                                <th className="pb-2 text-center">Actions</th>
                                              </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-150/50 text-slate-700">
                                              {meterHistory.map((rec, index) => {
                                                const formattedMonth = new Date(rec.date).toLocaleString('default', { month: 'long', year: 'numeric' });
                                                const isEditingMonthly = editingReadingId === rec.id;
                                                
                                                let trendBadge = null;
                                                if (index < meterHistory.length - 1) {
                                                  const prevMonth = meterHistory[index + 1];
                                                  if (rec.consumption !== null && prevMonth.consumption !== null && prevMonth.consumption > 0) {
                                                    const diff = rec.consumption - prevMonth.consumption;
                                                    if (diff > 0) {
                                                      trendBadge = (
                                                        <span className="text-xxs font-bold px-1.5 py-0.5 bg-rose-50 text-rose-600 rounded">
                                                          +{Math.round((diff / prevMonth.consumption) * 100)}% ↑
                                                        </span>
                                                      );
                                                    } else if (diff < 0) {
                                                      trendBadge = (
                                                        <span className="text-xxs font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded">
                                                          {Math.round((diff / prevMonth.consumption) * 100)}% ↓
                                                        </span>
                                                      );
                                                    } else {
                                                      trendBadge = <span className="text-xxs font-bold text-slate-400">-</span>;
                                                    }
                                                  }
                                                }

                                                return (
                                                  <tr key={rec.id} className="hover:bg-slate-100/60 font-semibold">
                                                    <td className="py-2.5 text-slate-700">{formattedMonth}</td>
                                                    
                                                    <td className="py-2.5 text-right font-mono text-slate-900">
                                                      {isEditingMonthly ? (
                                                        <div className="flex justify-end">
                                                          <input 
                                                            type="number" 
                                                            step="any" 
                                                            value={editingReadingVal} 
                                                            onChange={(e) => setEditingReadingVal(e.target.value)} 
                                                            className="w-24 border border-indigo-300 rounded px-2 py-1 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                                                            placeholder="Blank"
                                                          />
                                                        </div>
                                                      ) : (
                                                        rec.reading !== null ? rec.reading.toLocaleString() : <span className="text-slate-300 italic">Blank</span>
                                                      )}
                                                    </td>
                                                    
                                                    <td className="py-2.5 text-right text-indigo-700 font-extrabold">
                                                      {rec.consumption !== null ? `${rec.consumption.toLocaleString()} KWH` : <span className="text-rose-400 italic">Calculation Skipped</span>}
                                                    </td>
                                                    <td className="py-2.5 text-right text-emerald-600">
                                                      {rec.consumption !== null ? `₹${(rec.consumption * tariffRate).toLocaleString()}` : <span className="text-slate-300">-</span>}
                                                    </td>
                                                    <td className="py-2.5 text-center">{trendBadge || <span className="text-slate-400">-</span>}</td>
                                                    
                                                    <td className="py-2.5 text-center">
                                                      <div className="flex items-center justify-center gap-1.5">
                                                        {isEditingMonthly ? (
                                                          <>
                                                            <button type="button" onClick={() => saveEditReading(rec)} className="text-emerald-600 hover:bg-emerald-50 p-1 rounded" title="Save Reading"><CheckCircle2 className="h-4 w-4"/></button>
                                                            <button type="button" onClick={() => setEditingReadingId(null)} className="text-slate-400 hover:bg-slate-100 p-1 rounded" title="Cancel"><XCircle className="h-4 w-4"/></button>
                                                          </>
                                                        ) : (
                                                          <>
                                                            <button type="button" onClick={() => startEditReading(rec)} className="text-indigo-500 hover:bg-indigo-50 p-1 rounded" title="Edit Reading"><Edit2 className="h-3.5 w-3.5"/></button>
                                                            <button type="button" onClick={() => confirmDeleteReading(rec)} className="text-rose-500 hover:bg-rose-50 p-1 rounded" title="Delete Reading"><Trash2 className="h-3.5 w-3.5"/></button>
                                                          </>
                                                        )}
                                                      </div>
                                                    </td>
                                                  </tr>
                                                );
                                              })}
                                            </tbody>
                                          </table>
                                        </div>
                                      )}

                                    </div>
                                  )}

                                </div>
                              );
                            })
                          )}
                          
                          {/* INLINE METER ADDITION FORM */}
                          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                            {addingMeterToSub === sub.id ? (
                              <div className="flex flex-col sm:flex-row gap-2 items-center w-full">
                                <input 
                                  type="text" 
                                  value={newMeterForm.name} 
                                  onChange={e => setNewMeterForm({ ...newMeterForm, name: e.target.value })} 
                                  className="border border-indigo-200 px-3 py-1.5 text-sm rounded-lg flex-1 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                                  placeholder="New Meter Name" 
                                />
                                <input 
                                  type="text" 
                                  value={newMeterForm.code} 
                                  onChange={e => setNewMeterForm({ ...newMeterForm, code: e.target.value })} 
                                  className="border border-indigo-200 px-3 py-1.5 text-sm rounded-lg w-full sm:w-32 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                                  placeholder="Code ID (e.g. A1)" 
                                />
                                <input 
                                  type="number" 
                                  step="0.1" 
                                  value={newMeterForm.factor} 
                                  onChange={e => setNewMeterForm({ ...newMeterForm, factor: e.target.value })} 
                                  className="border border-indigo-200 px-3 py-1.5 text-sm rounded-lg w-full sm:w-24 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                                  placeholder="Factor" 
                                />
                                <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                                  <button type="button" onClick={() => saveNewMeter(sub.id)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-colors w-full sm:w-auto">Add</button>
                                  <button type="button" onClick={() => setAddingMeterToSub(null)} className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors w-full sm:w-auto">Cancel</button>
                                </div>
                              </div>
                            ) : (
                              <button 
                                type="button"
                                onClick={() => { setAddingMeterToSub(sub.id); setNewMeterForm({ name: '', code: '', factor: 1.0 }); }} 
                                className="text-xs font-extrabold text-indigo-600 flex items-center gap-1.5 hover:text-indigo-800 transition-colors py-1 px-2 rounded hover:bg-indigo-50"
                              >
                                <Plus className="h-4 w-4" /> Add New Meter to {sub.name}
                              </button>
                            )}
                          </div>

                        </div>
                      )}

                    </div>
                  );
                })}
            </div>

          </div>
        )}

        {/* --- VIEW 3: INLINE MONTHLY BULK DATA ENTRY PORTAL --- */}
        {activeTab === 'entry' && (
          <div className="animate-fadeIn max-w-5xl mx-auto space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-black text-slate-900">Enter Readings</h3>
              <p className="text-xs text-slate-400 mt-1">
                Enter readings for all locations inline on a single page. Click the "Save All Monthly Readings" button at the bottom once completed.
              </p>

              {bulkFormSuccess && (
                <div className="p-4 mt-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-emerald-800 animate-slideDown">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold text-sm">All readings saved successfully!</p>
                    <p className="text-xs mt-0.5">Calculated unit consumptions have updated all dashboard stats instantly.</p>
                  </div>
                </div>
              )}

              {/* CONTROLS AREA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xxs font-black text-slate-400 uppercase tracking-widest mb-1.5">Target Entry Month</label>
                  <input 
                    type="date"
                    required
                    value={bulkEntryDate}
                    onChange={(e) => setBulkEntryDate(e.target.value)}
                    className="w-full text-xs font-bold bg-white border border-slate-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xxs font-black text-slate-400 uppercase tracking-widest mb-1.5">Operator Initials</label>
                  <input 
                    type="text"
                    required
                    value={bulkEnteredBy}
                    onChange={(e) => setBulkEnteredBy(e.target.value)}
                    className="w-full text-xs font-bold bg-white border border-slate-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex items-end text-xs text-slate-500 font-medium pb-2">
                  <Info className="h-4 w-4 mr-1 text-indigo-500 shrink-0" />
                  <span>Unchanged fields will be ignored upon save.</span>
                </div>
              </div>
            </div>

            {/* UNIFIED STREAMLINED INPUT FORM */}
            <form onSubmit={handleBulkSubmit} className="space-y-6">
              
              {substations.map(sub => {
                const subMeters = metersMap[sub.id] || [];
                return (
                  <div key={sub.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 bg-slate-50 border-b border-slate-150 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-indigo-600" />
                        <h4 className="font-extrabold text-sm text-slate-800">{sub.name}</h4>
                      </div>
                      <span className="text-xxs font-black text-slate-400 uppercase tracking-wider bg-white border px-2 py-0.5 rounded-full">
                        {subMeters.length} Meters
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-wider">
                            <th className="px-6 py-3">Meter ID & Name</th>
                            <th className="px-6 py-3 text-right">Last Month rdg</th>
                            <th className="px-6 py-3 text-center">Factor</th>
                            <th className="px-6 py-3" style={{ width: '220px' }}>Current Month rdg</th>
                            <th className="px-6 py-3 text-right">Estimated Consumption (cu)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {subMeters.map(meter => {
                            const lastRecord = latestMeterReadingsMap[meter.id];
                            const lastReading = lastRecord && lastRecord.reading !== null ? lastRecord.reading : null;
                            const inputVal = bulkReadingsMap[meter.id] || '';
                            
                            let previewCons = '-';
                            if (inputVal !== '' && lastReading !== null) {
                              const typedNum = parseFloat(inputVal);
                              if (!isNaN(typedNum)) {
                                previewCons = `${Math.round((typedNum - lastReading) * meter.factor).toLocaleString()} KWH`;
                              }
                            } else if (inputVal !== '') {
                                previewCons = `Baseline Entry`;
                            }

                            return (
                              <tr key={meter.id} className="hover:bg-slate-50/40">
                                <td className="px-6 py-3.5">
                                  <div className="font-bold text-slate-800">{meter.name}</div>
                                  <div className="text-[10px] font-semibold text-slate-400 mt-0.5">Code: {meter.code}</div>
                                </td>
                                <td className="px-6 py-3.5 text-right font-mono font-bold text-slate-500">
                                  {lastReading !== null ? lastReading.toLocaleString() : <span className="text-slate-300 italic">None</span>}
                                </td>
                                <td className="px-6 py-3.5 text-center font-bold text-slate-400">
                                  x{meter.factor}
                                </td>
                                <td className="px-6 py-3.5">
                                  <input 
                                    id={`bulk-input-${meter.id}`}
                                    type="number"
                                    step="any"
                                    placeholder={lastReading !== null ? `Last: ${lastReading}` : 'Type Reading'}
                                    value={inputVal}
                                    onChange={(e) => handleBulkReadingChange(meter.id, e.target.value)}
                                    className="w-full text-xs font-bold font-mono border border-slate-300 rounded-lg py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
                                  />
                                </td>
                                <td className="px-6 py-3.5 text-right font-bold text-indigo-700">
                                  {previewCons}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}

              {/* STICKY BULK SAVE BAR */}
              <div className="bg-white p-5 rounded-2xl shadow-md border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-4 z-30">
                <div className="text-left">
                  <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">Verify Entries & Log</p>
                  <p className="text-xs text-slate-400 mt-0.5">Logging is written directly into active accounting history on submit.</p>
                </div>
                <button 
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Save All Monthly Readings</span>
                </button>
              </div>

            </form>

          </div>
        )}

        {/* --- VIEW 6: SYSTEM SETTINGS --- */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fadeIn max-w-5xl mx-auto">
            
            {/* --- EXPORT DATA SECTION --- */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
                <Download className="h-5 w-5 text-indigo-600" />
                Data Export
              </h3>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-slate-150">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800">Export System Records</h4>
                  <p className="text-xs text-slate-500 mt-1">Download a comprehensive dataset containing monthly meter readings.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={exportToCSV}
                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-600 hover:bg-slate-700 text-white font-extrabold text-sm rounded-lg shadow-sm transition-all whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export to CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportXLSX}
                    disabled={isExporting}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-lg shadow-sm transition-all whitespace-nowrap disabled:bg-emerald-400"
                  >
                    {isExporting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <FileCheck className="h-4 w-4" />}
                    <span>{isExporting ? "Building XLSX..." : "Export to XLSX"}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 mb-4">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                Energy Cost Settings
              </h3>
              
              {settingsSaved && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-emerald-800 text-xs font-bold animate-slideDown">
                  <CheckCircle2 className="h-4 w-4" />
                  Energy Cost Settings Saved Successfully
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-end gap-4 p-4 bg-slate-50 rounded-xl border border-slate-150">
                <div className="flex-1 w-full max-w-xs">
                  <label className="block text-xxs font-black text-slate-500 uppercase tracking-widest mb-1.5">Estimated Net Cost per Unit (₹/kWh)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={tariffRate}
                    onChange={(e) => setTariffRate(parseFloat(e.target.value) || 0)}
                    className="w-full font-mono font-bold bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900"
                  />
                </div>
                <button 
                  type="button"
                  onClick={() => {
                    setSettingsSaved(true);
                    setTimeout(() => setSettingsSaved(false), 3000);
                  }}
                  className="w-full sm:w-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-lg shadow-sm transition-colors"
                >
                  Save Settings
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-3">This globally updates the financial estimates across all dashboard calculations.</p>
            </div>
            
          </div>
        )}

      </main>

      {/* SYSTEM BOTTOM DECORATION FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} University Energy Accounting Dashboard. Optimized for IIT Gandhinagar Campus.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">System Diagnostics</a>
          </div>
        </div>
      </footer>

    </div>
  );
}