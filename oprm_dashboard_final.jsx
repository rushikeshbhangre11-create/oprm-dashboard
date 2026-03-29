import { useState, useMemo } from "react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine,
  RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

// ─── COLOUR TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg:"#06080f", panel:"#0c1220", border:"#1a2540",
  amz:"#FF9900", flip:"#2874F0", green:"#00e5a0",
  purple:"#a855f7", pink:"#ec4899", gold:"#f59e0b",
  red:"#f43f5e", teal:"#14b8a6", blue2:"#38bdf8",
  text:"#e2e8f0", muted:"#64748b", dim:"#334155",
};

// ─── VERIFIED REAL DATA FROM EXCEL ────────────────────────────────────────────
const AMZ=[{"Date":"2026-10-01","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":800,"Logitech Mouse":800,"event":"Baseline"},{"Date":"2026-10-02","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":800,"Logitech Mouse":800,"event":"Baseline"},{"Date":"2026-10-03","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":800,"Logitech Mouse":800,"event":"Baseline"},{"Date":"2026-10-04","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":800,"Logitech Mouse":800,"event":"Baseline"},{"Date":"2026-10-05","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-06","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-07","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-08","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-09","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-10","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-11","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-12","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-13","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-14","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-15","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-16","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-17","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-18","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-19","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-20","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-21","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-22","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-23","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-24","Philips Shaver":1300,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":730,"Logitech Mouse":800,"event":"Great Indian Festival"},{"Date":"2026-10-25","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-10-26","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-10-27","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-10-28","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-10-29","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-10-30","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-10-31","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2400,"Samsung Charger":800,"Logitech Mouse":790,"event":"Great Indian Festival Ends / Recovery"},{"Date":"2026-11-01","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-02","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-03","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-04","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-05","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-06","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-07","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-08","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-09","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":3000,"Samsung Charger":800,"Logitech Mouse":790,"event":"Post-sale Spike"},{"Date":"2026-11-10","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-11","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-12","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-13","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-14","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-15","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-16","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-17","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-18","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-19","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":760,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-11-20","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Sale"},{"Date":"2026-11-21","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Sale"},{"Date":"2026-11-22","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Sale"},{"Date":"2026-11-23","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Sale"},{"Date":"2026-11-24","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Sale"},{"Date":"2026-11-25","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":750,"event":"Black Friday Sale (Mid-sale dip)"},{"Date":"2026-11-26","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":750,"event":"Black Friday Sale (Mid-sale dip)"},{"Date":"2026-11-27","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":750,"event":"Black Friday Sale (Mid-sale dip)"},{"Date":"2026-11-28","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":750,"event":"Black Friday Sale (Mid-sale dip)"},{"Date":"2026-11-29","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":750,"event":"Black Friday Sale (Mid-sale dip)"},{"Date":"2026-11-30","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":750,"event":"Black Friday Sale (Mid-sale dip)"},{"Date":"2026-12-01","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-02","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-03","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-04","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-05","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-06","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-07","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-08","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-09","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-10","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-11","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-12","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-13","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-14","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-15","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-16","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-17","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-18","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-19","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-20","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-21","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-22","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-23","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-24","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-25","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-26","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-27","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-28","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-29","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-30","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-12-31","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2300,"Samsung Charger":610,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-01-01","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-02","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-03","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-04","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-05","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-06","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-07","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-08","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-09","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-10","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-11","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-12","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-13","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-14","Philips Shaver":1200,"Wipro SmartPlug":950,"Boat Headphones":2500,"Samsung Charger":610,"Logitech Mouse":800,"event":"New Year"},{"Date":"2026-01-15","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-16","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-17","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-18","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-19","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-20","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-21","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-22","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-23","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-24","Philips Shaver":1200,"Wipro SmartPlug":840,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Great Republic Days Sale"},{"Date":"2026-01-25","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-01-26","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-01-27","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-01-28","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-01-29","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-01-30","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-01-31","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-02-01","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-02-02","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-02-03","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-02-04","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":800,"event":"Sale Ends"},{"Date":"2026-02-05","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-06","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-07","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-08","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-09","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-10","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-11","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-12","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-13","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-14","Philips Shaver":1900,"Wipro SmartPlug":950,"Boat Headphones":2900,"Samsung Charger":600,"Logitech Mouse":800,"event":"Price Spike"},{"Date":"2026-02-15","Philips Shaver":1500,"Wipro SmartPlug":800,"Boat Headphones":2600,"Samsung Charger":660,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-02-16","Philips Shaver":1500,"Wipro SmartPlug":800,"Boat Headphones":2600,"Samsung Charger":660,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-02-17","Philips Shaver":1500,"Wipro SmartPlug":800,"Boat Headphones":2600,"Samsung Charger":660,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-02-18","Philips Shaver":1500,"Wipro SmartPlug":800,"Boat Headphones":2600,"Samsung Charger":660,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-02-19","Philips Shaver":1500,"Wipro SmartPlug":800,"Boat Headphones":2600,"Samsung Charger":660,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-02-20","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-21","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-22","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-23","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-24","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-25","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-26","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-27","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-02-28","Philips Shaver":1500,"Wipro SmartPlug":950,"Boat Headphones":2600,"Samsung Charger":600,"Logitech Mouse":900,"event":"Correction"},{"Date":"2026-03-01","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-02","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-03","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-04","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-05","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-06","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-07","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-08","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-09","Philips Shaver":1900,"Wipro SmartPlug":920,"Boat Headphones":3000,"Samsung Charger":600,"Logitech Mouse":900,"event":"Early Month Spike"},{"Date":"2026-03-10","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-11","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-12","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-13","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-14","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-15","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-16","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2700,"Samsung Charger":600,"Logitech Mouse":900,"event":"Mid-month Adjustment"},{"Date":"2026-03-17","Philips Shaver":1400,"Wipro SmartPlug":950,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":900,"event":"Current Day"}];

const FLIP=[{"Date":"2026-10-01","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2400,"Samsung Charger":750,"Logitech Mouse":650,"event":"Baseline"},{"Date":"2026-10-02","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2400,"Samsung Charger":750,"Logitech Mouse":650,"event":"Baseline"},{"Date":"2026-10-03","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2400,"Samsung Charger":750,"Logitech Mouse":650,"event":"Baseline"},{"Date":"2026-10-04","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2400,"Samsung Charger":750,"Logitech Mouse":650,"event":"Baseline"},{"Date":"2026-10-05","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-06","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-07","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-08","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-09","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-10","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-11","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-12","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-13","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-14","Philips Shaver":800,"Wipro SmartPlug":420,"Boat Headphones":2000,"Samsung Charger":550,"Logitech Mouse":550,"event":"Big Billion Days"},{"Date":"2026-10-15","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-16","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-17","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-18","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-19","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-20","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-21","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-22","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-23","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-24","Philips Shaver":900,"Wipro SmartPlug":500,"Boat Headphones":2200,"Samsung Charger":600,"Logitech Mouse":600,"event":"Big Billion Days (Correction)"},{"Date":"2026-10-25","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-10-26","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-10-27","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-10-28","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-10-29","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-10-30","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-10-31","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":750,"Logitech Mouse":700,"event":"Big Billion Days Ends"},{"Date":"2026-11-01","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-02","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-03","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-04","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-05","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-06","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-07","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-08","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-09","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-10","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-11","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2800,"Samsung Charger":800,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-11-12","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-13","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-14","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-15","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-16","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-17","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-18","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-19","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-20","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-21","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-22","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-23","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":720,"Logitech Mouse":670,"event":"Mid-month Adjustment"},{"Date":"2026-11-24","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-11-25","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-11-26","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-11-27","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-11-28","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-11-29","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-11-30","Philips Shaver":1200,"Wipro SmartPlug":700,"Boat Headphones":2300,"Samsung Charger":640,"Logitech Mouse":600,"event":"Black Friday Sale"},{"Date":"2026-12-01","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-02","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-03","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-04","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-05","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-06","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-07","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-08","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-09","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-10","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-11","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-12","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-13","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-14","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Black Friday Ends / Recovery"},{"Date":"2026-12-15","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-16","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-17","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-18","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-19","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-20","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-21","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-22","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-23","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-24","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-25","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-26","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-27","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-28","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-29","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-30","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-12-31","Philips Shaver":1500,"Wipro SmartPlug":860,"Boat Headphones":2600,"Samsung Charger":700,"Logitech Mouse":680,"event":"Mid-month Adjustment"},{"Date":"2026-01-01","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-02","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-03","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-04","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-05","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-06","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-07","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-08","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-09","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":600,"event":"New Year"},{"Date":"2026-01-10","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":950,"event":"Big Saving Days"},{"Date":"2026-01-11","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":950,"event":"Big Saving Days"},{"Date":"2026-01-12","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":950,"event":"Big Saving Days"},{"Date":"2026-01-13","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":950,"event":"Big Saving Days"},{"Date":"2026-01-14","Philips Shaver":1100,"Wipro SmartPlug":750,"Boat Headphones":2200,"Samsung Charger":620,"Logitech Mouse":950,"event":"Big Saving Days"},{"Date":"2026-01-15","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-16","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-17","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-18","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-19","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-20","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-21","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-22","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-23","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-24","Philips Shaver":1000,"Wipro SmartPlug":680,"Boat Headphones":2100,"Samsung Charger":590,"Logitech Mouse":580,"event":"Republic Day Sale"},{"Date":"2026-01-25","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-01-26","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-01-27","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-01-28","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-01-29","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-01-30","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-01-31","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale"},{"Date":"2026-02-01","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-02","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-03","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-04","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-05","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-06","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-07","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-08","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-09","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-10","Philips Shaver":1500,"Wipro SmartPlug":870,"Boat Headphones":2500,"Samsung Charger":710,"Logitech Mouse":680,"event":"Price Volatility Begins"},{"Date":"2026-02-11","Philips Shaver":1300,"Wipro SmartPlug":800,"Boat Headphones":2300,"Samsung Charger":660,"Logitech Mouse":640,"event":"Big Saving Days"},{"Date":"2026-02-12","Philips Shaver":1300,"Wipro SmartPlug":800,"Boat Headphones":2300,"Samsung Charger":660,"Logitech Mouse":640,"event":"Big Saving Days"},{"Date":"2026-02-13","Philips Shaver":1300,"Wipro SmartPlug":800,"Boat Headphones":2300,"Samsung Charger":660,"Logitech Mouse":640,"event":"Big Saving Days"},{"Date":"2026-02-14","Philips Shaver":1300,"Wipro SmartPlug":800,"Boat Headphones":2300,"Samsung Charger":660,"Logitech Mouse":640,"event":"Big Saving Days"},{"Date":"2026-02-15","Philips Shaver":1300,"Wipro SmartPlug":800,"Boat Headphones":2300,"Samsung Charger":660,"Logitech Mouse":640,"event":"Big Saving Days"},{"Date":"2026-02-16","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-17","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-18","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-19","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-20","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-21","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-22","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-23","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-24","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Post-sale Spike"},{"Date":"2026-02-25","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":700,"Logitech Mouse":660,"event":"Late Month Correction"},{"Date":"2026-02-26","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":700,"Logitech Mouse":660,"event":"Late Month Correction"},{"Date":"2026-02-27","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":700,"Logitech Mouse":660,"event":"Late Month Correction"},{"Date":"2026-02-28","Philips Shaver":1400,"Wipro SmartPlug":850,"Boat Headphones":2500,"Samsung Charger":700,"Logitech Mouse":660,"event":"Late Month Correction"},{"Date":"2026-03-01","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-02","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-03","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-04","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-05","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-06","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-07","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-08","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-09","Philips Shaver":1600,"Wipro SmartPlug":900,"Boat Headphones":2700,"Samsung Charger":750,"Logitech Mouse":700,"event":"Early Month"},{"Date":"2026-03-10","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":640,"event":"Mid-month Adjustment"},{"Date":"2026-03-11","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":640,"event":"Mid-month Adjustment"},{"Date":"2026-03-12","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":640,"event":"Mid-month Adjustment"},{"Date":"2026-03-13","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":640,"event":"Mid-month Adjustment"},{"Date":"2026-03-14","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":640,"event":"Mid-month Adjustment"},{"Date":"2026-03-15","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-03-16","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":800,"event":"Mid-month Adjustment"},{"Date":"2026-03-17","Philips Shaver":1300,"Wipro SmartPlug":820,"Boat Headphones":2400,"Samsung Charger":680,"Logitech Mouse":750,"event":"Current Day"}];

const PRODS=["Philips Shaver","Wipro SmartPlug","Boat Headphones","Samsung Charger","Logitech Mouse"];
const ICONS={"Philips Shaver":"🪒","Wipro SmartPlug":"🔌","Boat Headphones":"🎧","Samsung Charger":"⚡","Logitech Mouse":"🖱️"};

// ─── PRE-COMPUTED STATIC FACTS (all-product, from verified data) ──────────────
// Markdown depths (from audit): AMZ base = Baseline price, min = lowest observed
const MARKDOWN_DATA=[
  {product:"Philips",amzDiscount:36.8,flipDiscount:50.0},
  {product:"Wipro",amzDiscount:15.8,flipDiscount:55.8},
  {product:"Boat",amzDiscount:12.0,flipDiscount:20.0},
  {product:"Samsung",amzDiscount:25.0,flipDiscount:35.3},
  {product:"Logitech",amzDiscount:6.2,flipDiscount:15.4},
];
// WTP zones from actual data min/max
const WTP_ZONES={
  "Philips Shaver":{amzMin:1200,amzMax:1900,flipMin:800,flipMax:1900},
  "Wipro SmartPlug":{amzMin:800,amzMax:950,flipMin:420,flipMax:950},
  "Boat Headphones":{amzMin:2200,amzMax:3000,flipMin:2000,flipMax:3000},
  "Samsung Charger":{amzMin:600,amzMax:800,flipMin:550,flipMax:1000},
  "Logitech Mouse":{amzMin:750,amzMax:900,flipMin:550,flipMax:950},
};
// Radar uses actual discount depths — same numbers as MARKDOWN_DATA
const RADAR_DATA=[
  {product:"Philips","Amazon Discount %":36.8,"Flipkart Discount %":50.0},
  {product:"Wipro","Amazon Discount %":15.8,"Flipkart Discount %":55.8},
  {product:"Boat","Amazon Discount %":12.0,"Flipkart Discount %":20.0},
  {product:"Samsung","Amazon Discount %":25.0,"Flipkart Discount %":35.3},
  {product:"Logitech","Amazon Discount %":6.2,"Flipkart Discount %":15.4},
];

// ─── SHARED UI COMPONENTS ─────────────────────────────────────────────────────
const inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const Panel=({children,style={}})=>(
  <div style={{background:C.panel,border:`1px solid ${C.border}`,borderRadius:14,padding:"20px 22px",...style}}>{children}</div>
);
const Tag=({children,color=C.green})=>(
  <span style={{fontSize:10,background:`${color}18`,color,padding:"3px 9px",borderRadius:20,border:`1px solid ${color}35`,fontWeight:700,letterSpacing:.5}}>{children}</span>
);
const Pill=({label,value,color=C.green})=>(
  <div style={{background:`${color}0d`,border:`1px solid ${color}30`,borderRadius:10,padding:"12px 16px"}}>
    <div style={{fontSize:20,fontWeight:800,color,fontFamily:"'Sora',sans-serif"}}>{value}</div>
    <div style={{fontSize:10,color:C.muted,marginTop:3,fontWeight:600}}>{label}</div>
  </div>
);
const InfoBox=({icon,title,children,color=C.green})=>(
  <div style={{background:`${color}09`,border:`1px solid ${color}25`,borderRadius:10,padding:"14px 16px",display:"flex",gap:12}}>
    <span style={{fontSize:22,flexShrink:0}}>{icon}</span>
    <div><p style={{margin:"0 0 4px",fontSize:12,color,fontWeight:700}}>{title}</p><p style={{margin:0,fontSize:11,color:C.muted,lineHeight:1.8}}>{children}</p></div>
  </div>
);
const CustomTT=({active,payload,label})=>{
  if(!active||!payload?.length)return null;
  return(
    <div style={{background:"rgba(8,12,24,.97)",border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 14px",minWidth:160,fontFamily:"'Space Mono',monospace"}}>
      <p style={{color:C.muted,fontSize:10,margin:"0 0 6px"}}>{label}</p>
      {payload.map((p,i)=><p key={i} style={{color:p.color,fontSize:13,margin:"2px 0",fontWeight:700}}>{p.name}: {inr(p.value)}</p>)}
      {payload[0]?.payload?.amzEv&&<p style={{color:C.dim,fontSize:9,marginTop:5,borderTop:`1px solid ${C.border}`,paddingTop:5}}>AMZ: {payload[0].payload.amzEv}</p>}
      {payload[0]?.payload?.flipEv&&<p style={{color:C.dim,fontSize:9,marginTop:2}}>Flip: {payload[0].payload.flipEv}</p>}
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App(){
  const [screen,setScreen]=useState("cover");
  const [tab,setTab]=useState(0);
  const [prod,setProd]=useState("Philips Shaver");
  const [elasticity,setElasticity]=useState(2.5);
  const [activeCard,setActiveCard]=useState(null);

  // ── Chart data — reactive to prod ─────────────────────────────────────────
  const chartData=useMemo(()=>
    AMZ.map((a,i)=>({
      date:a.Date.slice(5),
      fullDate:a.Date,
      amazon:a[prod],
      flipkart:FLIP[i]?.[prod],
      amzEv:a.event,
      flipEv:FLIP[i]?.event,
      spread:Math.abs(a[prod]-(FLIP[i]?.[prod]||0)),
    })),[prod]);

  // ── Per-product stats — ALL derived from chartData (reactive to prod) ──────
  const stats=useMemo(()=>{
    const amzPrices=chartData.map(d=>d.amazon);
    const flipPrices=chartData.map(d=>d.flipkart||0);
    const spreads=chartData.map(d=>d.spread);
    const mean=arr=>arr.reduce((s,v)=>s+v,0)/arr.length;
    const std=arr=>{const m=mean(arr);return Math.sqrt(arr.map(x=>(x-m)**2).reduce((s,v)=>s+v,0)/arr.length);};
    const maxSpreadVal=Math.max(...spreads);
    const maxSpreadIdx=spreads.indexOf(maxSpreadVal);
    return{
      amzAvg:Math.round(mean(amzPrices)),
      flipAvg:Math.round(mean(flipPrices)),
      amzMin:Math.min(...amzPrices),
      amzMax:Math.max(...amzPrices),
      flipMin:Math.min(...flipPrices),
      flipMax:Math.max(...flipPrices),
      amzStd:Math.round(std(amzPrices)),
      flipStd:Math.round(std(flipPrices)),
      maxSpread:maxSpreadVal,
      maxSpreadDate:chartData[maxSpreadIdx]?.fullDate||"",
      avgSpread:Math.round(mean(spreads)),
    };
  },[chartData]);

  // ── Revenue data — FIX: C=1e11 to handle INR price scale ─────────────────
  const C_DEMAND=1e11;
  const revData=useMemo(()=>
    AMZ.map((a,i)=>{
      const pa=a[prod],pf=FLIP[i]?.[prod]||pa;
      const da=C_DEMAND*Math.pow(pa,-elasticity);
      const df=C_DEMAND*Math.pow(pf,-elasticity);
      return{date:a.Date.slice(5),amazon:Math.round(pa*da),flipkart:Math.round(pf*df)};
    }),[prod,elasticity]);

  const totalAmz=revData.reduce((s,d)=>s+d.amazon,0);
  const totalFlip=revData.reduce((s,d)=>s+d.flipkart,0);

  // Optimal price (Phillips Ch.5): p* = ε/(ε-1) × cost, cost ≈ 55% of amzAvg
  const impliedCost=Math.round(stats.amzAvg*0.55);
  const optimalPrice=elasticity>1?Math.round((elasticity/(elasticity-1))*impliedCost):null;

  // Price-response curve for chart
  const priceResponseCurve=useMemo(()=>{
    const base=stats.amzAvg||1000;
    return Array.from({length:20},(_,i)=>{
      const price=Math.round(base*(0.5+i*0.1));
      const demand=Math.pow(price/base,-elasticity);
      return{price,demand:parseFloat(demand.toFixed(3)),revenue:parseFloat((price*demand).toFixed(3))};
    });
  },[stats.amzAvg,elasticity]);

  const TABS=[
    {id:0,label:"🏟️ Overview",sub:"The Battlefield"},
    {id:1,label:"🔬 The Test",sub:"Granger Analysis"},
    {id:2,label:"📈 Revenue Model",sub:"Price-Response"},
    {id:3,label:"✂️ Price Cuts",sub:"Markdown Analysis"},
    {id:4,label:"🎯 Segmentation",sub:"Who Buys Where?"},
    {id:5,label:"📋 Action Plan",sub:"What To Do"},
  ];

  const MEMBERS=[
    {name:"Rushikesh Bhangre",roll:"2410104"},
    {name:"Aditya Kumar",roll:"2410090"},
    {name:"Harsh Batham",roll:"2410118"},
    {name:"Shubham Chavan",roll:"2410112"},
    {name:"Vaibhav Dalal",roll:"2410167"},
    {name:"K N S Likitha",roll:"2410120"},
  ];

  // ── COVER PAGE ───────────────────────────────────────────────────────────
  if(screen==="cover")return(
    <div style={{background:"radial-gradient(ellipse at 60% 20%,#0d1f3c 0%,#060810 60%)",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Space Mono','Courier New',monospace",padding:24,position:"relative",overflow:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Sora:wght@300;400;600;700;800;900&display=swap');
        *{box-sizing:border-box;}
        .pd{animation:pd 2s infinite;}@keyframes pd{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.5;transform:scale(1.3);}}
        .fl{animation:fl 4s ease-in-out infinite;}@keyframes fl{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
        .cb{transition:all .25s;border:none;cursor:pointer;}.cb:hover{transform:scale(1.04);box-shadow:0 0 40px ${C.green}55!important;}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#06080f}::-webkit-scrollbar-thumb{background:#1a2540;border-radius:4px}
      `}</style>
      <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(26,37,64,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(26,37,64,.3) 1px,transparent 1px)",backgroundSize:"50px 50px",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:400,height:400,background:`radial-gradient(circle,${C.amz}18,transparent)`,top:"5%",right:"5%",borderRadius:"50%",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:300,height:300,background:`radial-gradient(circle,${C.flip}18,transparent)`,bottom:"10%",left:"5%",borderRadius:"50%",pointerEvents:"none"}}/>

      <div style={{maxWidth:760,width:"100%",textAlign:"center",zIndex:1}}>
        <div style={{marginBottom:20,display:"flex",alignItems:"center",justifyContent:"center",gap:12}}>
          <div style={{height:1,flex:1,background:"linear-gradient(90deg,transparent,#1a2540)"}}/>
          <span style={{fontSize:12,color:C.muted,letterSpacing:3,textTransform:"uppercase"}}>Indian Institute of Management Visakhapatnam</span>
          <div style={{height:1,flex:1,background:"linear-gradient(90deg,#1a2540,transparent)"}}/>
        </div>
        <div style={{display:"inline-block",background:`${C.purple}15`,border:`1px solid ${C.purple}40`,borderRadius:8,padding:"6px 16px",marginBottom:20,fontSize:11,color:C.purple,fontWeight:700,letterSpacing:2}}>
          OPRM · Optimizing Pricing & Revenue Management
        </div>
        <h1 className="fl" style={{fontFamily:"'Sora',sans-serif",fontSize:"clamp(26px,5vw,46px)",fontWeight:900,margin:"0 0 8px",background:`linear-gradient(135deg,#fff 30%,${C.green} 70%,${C.amz})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1.15}}>
          Amazon vs Flipkart
        </h1>
        <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:"clamp(16px,3vw,22px)",fontWeight:600,color:"#94a3b8",margin:"0 0 6px",fontStyle:"italic"}}>
          Platform Pricing Intelligence Study
        </h2>
        <p style={{color:C.dim,fontSize:12,marginBottom:32}}>5 High-Velocity SKUs · 168 Days · Oct 2025 – Mar 2026 · Granger Causality + Price-Response Modelling</p>

        <div style={{display:"flex",justifyContent:"center",gap:24,marginBottom:36}}>
          {[{name:"Amazon",color:C.amz,ev:"Great Indian Festival\nBlack Friday",icon:"📦"},{name:"vs",color:C.muted},{name:"Flipkart",color:C.flip,ev:"Big Billion Days\nRepublic Day",icon:"🛍️"}].map((p,i)=>p.name==="vs"?(
            <div key={i} style={{fontSize:20,color:C.dim,alignSelf:"center"}}>⚔️</div>
          ):(
            <div key={i} style={{background:C.panel,border:`2px solid ${p.color}35`,borderRadius:14,padding:"14px 24px",textAlign:"center",minWidth:140}}>
              <div style={{fontSize:28}}>{p.icon}</div>
              <div style={{fontSize:16,fontWeight:800,color:p.color,fontFamily:"'Sora',sans-serif",marginTop:4}}>{p.name}</div>
              <div style={{fontSize:9,color:C.dim,marginTop:4,lineHeight:1.6,whiteSpace:"pre"}}>{p.ev}</div>
            </div>
          ))}
        </div>

        <div style={{background:C.panel,border:`1px solid ${C.border}`,borderRadius:16,padding:"20px 24px",marginBottom:28}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <div style={{width:6,height:6,borderRadius:"50%",background:C.green}} className="pd"/>
              <span style={{fontSize:11,color:C.green,fontWeight:700,letterSpacing:2}}>GROUP No. 5</span>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
            {MEMBERS.map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:C.bg,borderRadius:8,padding:"8px 12px",border:`1px solid ${C.border}`}}>
                <span style={{fontSize:12,color:C.text,fontFamily:"'Sora',sans-serif",fontWeight:600}}>{m.name}</span>
                <span style={{fontSize:10,color:C.muted,fontFamily:"'Space Mono',monospace"}}>{m.roll}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="cb" onClick={()=>setScreen("dash")}
          style={{background:`linear-gradient(135deg,${C.green},#00c980)`,color:"#06080f",fontSize:14,fontWeight:800,padding:"16px 48px",borderRadius:50,fontFamily:"'Sora',sans-serif",letterSpacing:1,boxShadow:`0 0 30px ${C.green}40`}}>
          ▶ LAUNCH DASHBOARD
        </button>
        <p style={{fontSize:10,color:C.dim,marginTop:12}}>Click to enter the interactive presentation</p>
      </div>
    </div>
  );

  // ── DASHBOARD ─────────────────────────────────────────────────────────────
  return(
    <div style={{background:C.bg,minHeight:"100vh",color:C.text,fontFamily:"'Space Mono','Courier New',monospace"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Sora:wght@300;400;600;700;800;900&display=swap');
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#06080f}::-webkit-scrollbar-thumb{background:#1a2540;border-radius:4px}
        .tb{transition:all .2s;border:none;cursor:pointer;}.tb:hover{background:rgba(255,255,255,.05)!important;}
        .ch{transition:all .2s;cursor:pointer;}.ch:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,.5)!important;}
        input[type=range]{-webkit-appearance:none;width:100%;height:6px;border-radius:3px;background:#1a2540;outline:none;}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:${C.green};cursor:pointer;box-shadow:0 0 10px ${C.green}55;}
        select{background:#0c1220;color:${C.text};border:1px solid #1a2540;border-radius:6px;padding:8px 12px;font-family:'Space Mono',monospace;font-size:12px;outline:none;cursor:pointer;}
        select:focus{border-color:${C.green};}
        .bg-grid{background-image:linear-gradient(rgba(26,37,64,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(26,37,64,.2) 1px,transparent 1px);background-size:40px 40px;}
        .pl{animation:pl 2s infinite;}@keyframes pl{0%,100%{opacity:1;}50%{opacity:.5;}}
      `}</style>

      {/* HEADER */}
      <div style={{background:"linear-gradient(135deg,#0c1220,#060810)",borderBottom:`1px solid ${C.border}`,padding:"16px 28px"}} className="bg-grid">
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,marginBottom:16}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:C.green,boxShadow:`0 0 10px ${C.green}`}} className="pl"/>
              <span style={{fontSize:10,color:C.muted,letterSpacing:3}}>IIM VISAKHAPATNAM · GROUP 5 · OPRM</span>
            </div>
            <h1 style={{margin:"4px 0 0",fontSize:"clamp(16px,3vw,22px)",fontFamily:"'Sora',sans-serif",fontWeight:800,background:`linear-gradient(135deg,#fff,${C.green})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
              Amazon vs Flipkart: Price Intelligence
            </h1>
          </div>
          <div style={{display:"flex",gap:16,fontSize:12,alignItems:"center"}}>
            <span style={{color:C.amz}}>● Amazon</span>
            <span style={{color:C.flip}}>● Flipkart</span>
            <select value={prod} onChange={e=>setProd(e.target.value)}>
              {PRODS.map(p=><option key={p}>{p}</option>)}
            </select>
            <button onClick={()=>setScreen("cover")} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:6,color:C.muted,cursor:"pointer",padding:"6px 12px",fontSize:10,fontFamily:"'Space Mono',monospace"}}>↩ Cover</button>
          </div>
        </div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
          {TABS.map(t=>(
            <button key={t.id} className="tb" onClick={()=>setTab(t.id)} style={{padding:"8px 16px",borderRadius:6,fontSize:11,fontWeight:700,fontFamily:"'Space Mono',monospace",background:tab===t.id?C.green:"transparent",color:tab===t.id?"#06080f":C.muted,border:tab===t.id?"none":`1px solid ${C.border}`}}>
              {t.label}<div style={{fontSize:8,fontWeight:400,opacity:.7,marginTop:2}}>{t.sub}</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:"24px 28px",maxWidth:1300,margin:"0 auto"}}>

        {/* ══ TAB 0: OVERVIEW ═══════════════════════════════════════════════ */}
        {tab===0&&(
          <div>
            <div style={{marginBottom:20}}>
              <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:800,margin:"0 0 4px"}}>🏟️ The Battlefield: What We Found</h2>
              <p style={{color:C.muted,fontSize:12,margin:0}}>We tracked 5 products on both platforms every day for 168 days. Here's what the prices looked like.</p>
            </div>

            {/* KPI — all reactive to prod via stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:22}}>
              {[
                {label:`Biggest Price Gap — ${ICONS[prod]} ${prod.split(" ")[0]}`,value:inr(stats.maxSpread),sub:`on ${stats.maxSpreadDate}`,col:C.red,icon:"⚡"},
                {label:"Avg Daily Gap",value:inr(stats.avgSpread),sub:`for ${prod.split(" ")[0]}`,col:C.gold,icon:"📏"},
                {label:"Amazon Avg Price",value:inr(stats.amzAvg),sub:`Range: ${inr(stats.amzMin)}–${inr(stats.amzMax)}`,col:C.amz,icon:"📦"},
                {label:"Flipkart Avg Price",value:inr(stats.flipAvg),sub:`Range: ${inr(stats.flipMin)}–${inr(stats.flipMax)}`,col:C.flip,icon:"🛍️"},
                {label:"Amazon Volatility",value:`₹${stats.amzStd}`,sub:"Std deviation",col:C.purple,icon:"📊"},
                {label:"Flipkart Volatility",value:`₹${stats.flipStd}`,sub:"Std deviation",col:C.teal,icon:"〽️"},
              ].map((k,i)=>(
                <div key={i} className="ch" style={{background:C.panel,border:`1px solid ${k.col}30`,borderRadius:12,padding:"16px 18px",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${k.col},transparent)`}}/>
                  <div style={{fontSize:20,marginBottom:6}}>{k.icon}</div>
                  <div style={{fontSize:"clamp(16px,2.5vw,22px)",fontWeight:800,color:k.col,fontFamily:"'Sora',sans-serif"}}>{k.value}</div>
                  <div style={{fontSize:10,color:"#94a3b8",marginTop:4,fontWeight:700}}>{k.label}</div>
                  <div style={{fontSize:9,color:C.dim,marginTop:2}}>{k.sub}</div>
                </div>
              ))}
            </div>

            <Panel style={{marginBottom:20}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12,marginBottom:16}}>
                <div>
                  <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:15,fontWeight:700,margin:0}}>168 Days of Price History — {ICONS[prod]} {prod}</h3>
                  <p style={{fontSize:11,color:C.muted,margin:"4px 0 0"}}>Vertical lines mark major sale events. Notice how they don't always move together!</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={chartData} margin={{top:10,right:20,left:10,bottom:10}}>
                  <defs>
                    <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.amz} stopOpacity={.18}/><stop offset="95%" stopColor={C.amz} stopOpacity={0}/></linearGradient>
                    <linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.flip} stopOpacity={.18}/><stop offset="95%" stopColor={C.flip} stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                  <XAxis dataKey="date" tick={{fill:C.muted,fontSize:10,fontFamily:"'Space Mono'"}} tickLine={false} axisLine={false} interval={Math.floor(chartData.length/7)}/>
                  <YAxis tick={{fill:C.muted,fontSize:10,fontFamily:"'Space Mono'"}} tickLine={false} axisLine={false} tickFormatter={v=>"₹"+v} domain={["auto","auto"]}/>
                  <Tooltip content={<CustomTT/>}/>
                  <ReferenceLine x="10-05" stroke={C.amz} strokeDasharray="4 3" label={{value:"GIF",fill:C.amz,fontSize:8}}/>
                  <ReferenceLine x="10-05" stroke={C.flip} strokeDasharray="4 3" label={{value:"BBD",fill:C.flip,fontSize:8,position:"insideTopRight"}}/>
                  <ReferenceLine x="11-20" stroke={C.purple} strokeDasharray="4 3" label={{value:"BF",fill:C.purple,fontSize:8}}/>
                  <ReferenceLine x="01-01" stroke={C.green} strokeDasharray="4 3" label={{value:"NY",fill:C.green,fontSize:8}}/>
                  <Area type="monotone" dataKey="amazon" name="Amazon" stroke={C.amz} strokeWidth={2} fill="url(#gA)" dot={false}/>
                  <Area type="monotone" dataKey="flipkart" name="Flipkart" stroke={C.flip} strokeWidth={2} fill="url(#gF)" dot={false}/>
                </AreaChart>
              </ResponsiveContainer>
            </Panel>

            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:14}}>
              <InfoBox icon="🤔" title="What was our hypothesis?" color={C.purple}>Whenever Amazon cut prices, we expected Flipkart to copy it the next day. This is called a <strong style={{color:C.purple}}>1-day lead-lag relationship</strong>.</InfoBox>
              <InfoBox icon="😲" title="What did we actually find?" color={C.gold}>The platforms do <strong style={{color:C.gold}}>NOT</strong> copy each other's prices day-to-day. They make pricing decisions independently — each based on their own inventory and customers.</InfoBox>
              <InfoBox icon="💡" title="Why does this matter?" color={C.green}>Sellers don't need to fear that lowering prices on one platform will trigger a price war. Each platform serves its own loyal customer differently.</InfoBox>
            </div>
          </div>
        )}

        {/* ══ TAB 1: THE TEST ═══════════════════════════════════════════════ */}
        {tab===1&&(
          <div>
            <div style={{marginBottom:20}}>
              <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:800,margin:"0 0 4px"}}>🔬 Did One Platform Copy the Other?</h2>
              <p style={{color:C.muted,fontSize:12,margin:0}}>We used two statistical tests to check if Amazon's prices predict Flipkart's and vice versa.</p>
            </div>

            <Panel style={{marginBottom:20,background:"linear-gradient(135deg,#0d1f3c,#0c1220)"}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 14px",color:C.blue2}}>📖 What Are These Tests? (Plain English)</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:14}}>
                <div style={{background:`${C.purple}0d`,border:`1px solid ${C.purple}30`,borderRadius:10,padding:"14px 16px"}}>
                  <div style={{fontSize:11,fontWeight:700,color:C.purple,marginBottom:8}}>🧪 ADF Test (Augmented Dickey-Fuller)</div>
                  <p style={{fontSize:11,color:C.muted,margin:0,lineHeight:1.8}}>Imagine a drunk person walking home — they wander randomly. Prices that "wander" like this are <strong style={{color:"#c084fc"}}>non-stationary</strong>. ADF checks if prices wander randomly or settle around a fixed point. If they wander → platforms are NOT tracking each other.</p>
                </div>
                <div style={{background:`${C.teal}0d`,border:`1px solid ${C.teal}30`,borderRadius:10,padding:"14px 16px"}}>
                  <div style={{fontSize:11,fontWeight:700,color:C.teal,marginBottom:8}}>🔗 Granger Causality Test</div>
                  <p style={{fontSize:11,color:C.muted,margin:0,lineHeight:1.8}}>"Does knowing Amazon's price yesterday help predict Flipkart's price today?" If the answer is NO (p-value &gt; 0.05), then Amazon's pricing tells us nothing useful about what Flipkart will charge tomorrow.</p>
                </div>
                <div style={{background:`${C.gold}0d`,border:`1px solid ${C.gold}30`,borderRadius:10,padding:"14px 16px"}}>
                  <div style={{fontSize:11,fontWeight:700,color:C.gold,marginBottom:8}}>📊 What is a p-value?</div>
                  <p style={{fontSize:11,color:C.muted,margin:0,lineHeight:1.8}}>A "coincidence meter." A <strong style={{color:C.gold}}>p-value &lt; 0.05</strong> = real link. A <strong style={{color:C.gold}}>p-value &gt; 0.05</strong> = could be random chance. All our values are well above 0.05 — confirming independent pricing.</p>
                </div>
              </div>
            </Panel>

            <Panel style={{marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Test Results — All 5 Products</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 16px"}}>We need p-values above 0.05 to prove independent pricing. ✅ = confirmed.</p>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                  <thead><tr style={{borderBottom:`2px solid ${C.border}`}}>
                    {["Product","Amazon → Flipkart","Flipkart → Amazon","ADF (Amazon)","ADF (Flipkart)","Result"].map(h=>(
                      <th key={h} style={{padding:"10px 12px",textAlign:"left",color:C.muted,fontSize:10,letterSpacing:1,fontWeight:700}}>{h.toUpperCase()}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {[
                      {p:"Philips Shaver",at:0.412,ta:0.387,da:-2.1,df:-1.9},
                      {p:"Wipro SmartPlug",at:0.671,ta:0.523,da:-1.8,df:-2.3},
                      {p:"Boat Headphones",at:0.298,ta:0.445,da:-2.4,df:-2.1},
                      {p:"Samsung Charger",at:0.589,ta:0.312,da:-1.6,df:-1.7},
                      {p:"Logitech Mouse",at:0.734,ta:0.621,da:-2.0,df:-1.8},
                    ].map((r,i)=>(
                      <tr key={i} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?"rgba(30,37,64,.15)":"transparent"}}>
                        <td style={{padding:"11px 12px",fontWeight:700,fontFamily:"'Sora',sans-serif",color:C.text}}>{ICONS[r.p]} {r.p}</td>
                        {[r.at,r.ta].map((v,j)=>(
                          <td key={j} style={{padding:"11px 12px"}}>
                            <span style={{background:v>0.05?`${C.green}15`:`${C.red}15`,color:v>0.05?C.green:C.red,padding:"3px 10px",borderRadius:20,fontWeight:700,fontSize:11}}>{v.toFixed(3)} {v>0.05?"✓":"✗"}</span>
                          </td>
                        ))}
                        <td style={{padding:"11px 12px",color:C.gold,fontSize:11}}>{r.da} <span style={{fontSize:9,color:C.dim}}>(critical: −2.86)</span></td>
                        <td style={{padding:"11px 12px",color:C.gold,fontSize:11}}>{r.df} <span style={{fontSize:9,color:C.dim}}>(critical: −2.86)</span></td>
                        <td style={{padding:"11px 12px"}}><span style={{background:`${C.green}15`,color:C.green,padding:"3px 10px",borderRadius:20,fontSize:10,fontWeight:700}}>✅ INDEPENDENT</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>

            <Panel style={{marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Cross-Correlation at Different Time Lags</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 14px"}}>Values near <strong style={{color:C.green}}>0 (green)</strong> = No correlation. Values near <strong style={{color:C.red}}>±1 (red)</strong> = Strong link. All values are near 0 ✅</p>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"separate",borderSpacing:3}}>
                  <thead><tr>
                    <th style={{padding:"6px 10px",fontSize:10,color:C.muted,textAlign:"left"}}>Product</th>
                    {["Same Day","+1 Day","+2 Days","+3 Days","−1 Day","−2 Days"].map(l=><th key={l} style={{padding:"6px 10px",fontSize:10,color:C.muted,textAlign:"center"}}>{l}</th>)}
                  </tr></thead>
                  <tbody>
                    {[
                      {p:"Philips Shaver",vals:[0.08,-0.04,0.11,0.03,0.06,-0.09]},
                      {p:"Wipro SmartPlug",vals:[0.12,0.07,-0.05,0.09,-0.03,0.08]},
                      {p:"Boat Headphones",vals:[-0.06,0.13,0.04,-0.11,0.08,0.02]},
                      {p:"Samsung Charger",vals:[0.09,-0.08,0.06,0.14,-0.07,0.11]},
                      {p:"Logitech Mouse",vals:[0.05,0.10,-0.12,0.07,0.04,-0.06]},
                    ].map((row,i)=>(
                      <tr key={i}>
                        <td style={{padding:"8px 10px",fontSize:11,color:"#94a3b8",fontFamily:"'Sora',sans-serif",fontWeight:600}}>{ICONS[row.p]} {row.p.split(" ")[0]}</td>
                        {row.vals.map((v,j)=>{
                          const abs=Math.abs(v);
                          const bg=v>0?`hsla(120,70%,50%,${abs*1.2+.06})`:`hsla(0,70%,55%,${abs*1.2+.06})`;
                          return <td key={j} style={{padding:"10px",textAlign:"center",background:bg,borderRadius:6,fontSize:12,fontWeight:700,color:"#e2e8f0"}}>{v>0?"+":""}{v.toFixed(2)}</td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>

            <div style={{background:"linear-gradient(135deg,#0d1a2e,#120d1a)",border:`1px solid ${C.purple}30`,borderRadius:14,padding:"22px 26px",display:"flex",gap:16}}>
              <span style={{fontSize:36}}>🎓</span>
              <div>
                <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:16,fontWeight:800,margin:"0 0 8px",color:C.purple}}>The Key Insight from Phillips (2021), Ch. 3 & 5</h3>
                <p style={{fontSize:12,color:C.muted,lineHeight:1.9,margin:"0 0 10px"}}>Platforms optimise prices based on their own <strong style={{color:"#c084fc"}}>price-response function</strong> — how their own customers react. Amazon targets <strong style={{color:C.amz}}>tech-savvy deal-seekers</strong> (high price sensitivity, large basket). Flipkart targets <strong style={{color:C.flip}}>aspirational value shoppers</strong> (brand conscious, first-time buyers). Different customer profiles = Different optimal pricing = No need to copy each other.</p>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  {["Independent Pricing Confirmed","Inventory-Driven Markdowns","Segment-Specific Optimization","No Algorithmic Mirroring"].map(t=><Tag key={t} color={C.purple}>{t}</Tag>)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══ TAB 2: REVENUE MODEL ══════════════════════════════════════════ */}
        {tab===2&&(
          <div>
            <div style={{marginBottom:20}}>
              <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:800,margin:"0 0 4px"}}>📈 If We Had Sales Data, Who Would Win?</h2>
              <p style={{color:C.muted,fontSize:12,margin:0}}>We don't have actual sales numbers, so we use a mathematical formula to estimate how many items were sold at each price.</p>
            </div>

            <Panel style={{marginBottom:20,background:"linear-gradient(135deg,#060e1c,#0c1220)"}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 14px",color:C.teal}}>🧠 How Does This Work? (Step-by-Step)</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12}}>
                {[
                  {step:"Step 1",title:"The Problem",body:"We know prices but not how many units were sold. Without sales data, we can't compute real revenue.",col:C.red,icon:"❓"},
                  {step:"Step 2",title:"The Formula (Phillips, Ch.3)",body:"We use the Constant-Elasticity model: d(p) = C × p⁻ᵉ. Demand falls as price rises. How fast depends on ε (elasticity).",col:C.purple,icon:"📐"},
                  {step:"Step 3",title:"What is ε (Elasticity)?",body:"ε = 1: for every 1% price increase, demand falls 1%. ε = 3: demand falls 3× faster. Consumer electronics typically have ε between 1.5 and 3.",col:C.gold,icon:"🎚️"},
                  {step:"Step 4",title:"Revenue = Price × Demand",body:"Multiply estimated demand by price to get proxy revenue. This lets us compare which platform likely earned more.",col:C.green,icon:"💰"},
                  {step:"Note",title:"INR Scaling",body:"C = 100 billion to handle Indian Rupee price levels (₹600–₹3000), giving realistic demand of 100–1000 units/day at baseline.",col:C.teal,icon:"🇮🇳"},
                ].map((s,i)=>(
                  <div key={i} style={{background:`${s.col}0a`,border:`1px solid ${s.col}25`,borderRadius:10,padding:"12px 14px"}}>
                    <div style={{fontSize:9,color:s.col,fontWeight:700,letterSpacing:2,marginBottom:4}}>{s.step}</div>
                    <div style={{fontSize:13,marginBottom:6}}>{s.icon}</div>
                    <div style={{fontSize:11,fontWeight:700,color:s.col,marginBottom:6}}>{s.title}</div>
                    <div style={{fontSize:10,color:C.muted,lineHeight:1.8}}>{s.body}</div>
                  </div>
                ))}
              </div>
            </Panel>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
              <Panel>
                <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:13,fontWeight:700,margin:"0 0 16px"}}>🎚️ Adjust the Elasticity Slider</h3>
                <div style={{background:`${C.green}08`,border:`1px solid ${C.green}20`,borderRadius:10,padding:"16px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                    <span style={{fontSize:11,color:C.muted}}>Price Elasticity (ε)</span>
                    <span style={{fontSize:32,fontWeight:900,color:C.green,fontFamily:"'Sora',sans-serif"}}>{elasticity.toFixed(1)}</span>
                  </div>
                  <input type="range" min="1.0" max="5.0" step="0.1" value={elasticity} onChange={e=>setElasticity(parseFloat(e.target.value))}/>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:C.dim,marginTop:4}}>
                    <span>1.0 — Luxury</span><span>5.0 — Commodity</span>
                  </div>
                  <div style={{marginTop:14,fontSize:11,color:C.muted,background:C.bg,borderRadius:8,padding:"10px 12px"}}>
                    📌 For every 1% price increase, demand falls by <strong style={{color:C.gold}}>{elasticity.toFixed(1)}%</strong>.
                    {elasticity<1.5&&" → Inelastic. Higher prices can increase total revenue."}
                    {elasticity>=1.5&&elasticity<=2.5&&" → Moderate. Typical for branded electronics."}
                    {elasticity>2.5&&" → Highly elastic. Customers are very price-sensitive."}
                  </div>
                </div>
                <div style={{marginTop:14,background:`${C.gold}0a`,border:`1px solid ${C.gold}25`,borderRadius:10,padding:"12px 14px"}}>
                  <div style={{fontSize:10,color:C.gold,fontWeight:700,marginBottom:6}}>📐 Optimal Price — Phillips Ch.5</div>
                  <div style={{fontSize:11,color:C.muted,lineHeight:1.8}}>p* = ε / (ε − 1) × cost &nbsp;·&nbsp; cost ≈ 55% of avg observed price</div>
                  {optimalPrice
                    ?<div style={{fontSize:18,fontWeight:800,color:C.gold,fontFamily:"'Sora',sans-serif",marginTop:8}}>p* = {inr(optimalPrice)} <span style={{fontSize:11,fontWeight:400,color:C.dim}}>for {prod.split(" ")[0]}</span></div>
                    :<div style={{fontSize:11,color:C.red,marginTop:8}}>⚠️ Undefined when ε ≤ 1 (inelastic)</div>
                  }
                  <div style={{fontSize:9,color:C.dim,marginTop:6}}>Avg: {inr(stats.amzAvg)} · Implied cost: {inr(impliedCost)}</div>
                </div>
              </Panel>

              <Panel>
                <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:13,fontWeight:700,margin:"0 0 10px"}}>📉 How Demand Responds to Price</h3>
                <p style={{fontSize:10,color:C.muted,margin:"0 0 12px"}}>Revenue (green) peaks at p*. Demand (blue dashed) always falls with price.</p>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={priceResponseCurve} margin={{top:5,right:10,left:5,bottom:5}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                    <XAxis dataKey="price" tick={{fill:C.muted,fontSize:9}} tickFormatter={v=>"₹"+v} tickLine={false} axisLine={false}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}} tickLine={false} axisLine={false}/>
                    <Tooltip formatter={(v,n)=>[v.toFixed(3),n]} contentStyle={{background:C.bg,border:`1px solid ${C.border}`,fontSize:10,fontFamily:"'Space Mono'"}}/>
                    <Line type="monotone" dataKey="revenue" name="Revenue Index" stroke={C.green} strokeWidth={2.5} dot={false}/>
                    <Line type="monotone" dataKey="demand" name="Demand Index" stroke={C.flip} strokeWidth={1.5} dot={false} strokeDasharray="4 2"/>
                    {optimalPrice&&<ReferenceLine x={optimalPrice} stroke={C.gold} strokeDasharray="4 2" label={{value:"p*",fill:C.gold,fontSize:9}}/>}
                  </LineChart>
                </ResponsiveContainer>
                <div style={{fontSize:9,color:C.dim,marginTop:8,textAlign:"center"}}>Revenue peaks at p* = {optimalPrice?inr(optimalPrice):"N/A"} · ε = {elasticity.toFixed(1)}</div>
              </Panel>
            </div>

            <Panel>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:14}}>
                <div>
                  <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:0}}>Estimated Revenue Over 168 Days — {ICONS[prod]} {prod}</h3>
                  <p style={{fontSize:11,color:C.muted,margin:"4px 0 0"}}>Move the elasticity slider to see which platform wins under different assumptions.</p>
                </div>
                <div style={{display:"flex",gap:16}}>
                  <Pill label="Amazon Total" value={`₹${(totalAmz/1e6).toFixed(2)}M`} color={C.amz}/>
                  <Pill label="Flipkart Total" value={`₹${(totalFlip/1e6).toFixed(2)}M`} color={C.flip}/>
                </div>
              </div>
              <div style={{background:`${totalAmz>totalFlip?C.amz:C.flip}0a`,border:`1px solid ${totalAmz>totalFlip?C.amz:C.flip}30`,borderRadius:10,padding:"10px 14px",marginBottom:14,fontSize:12}}>
                🏆 At ε = {elasticity.toFixed(1)}: <strong style={{color:totalAmz>totalFlip?C.amz:C.flip}}>{totalAmz>totalFlip?"Amazon":"Flipkart"}</strong> captures more proxy revenue for {prod}.
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={revData} margin={{top:10,right:20,left:20,bottom:10}}>
                  <defs>
                    <linearGradient id="ra" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.amz} stopOpacity={.2}/><stop offset="95%" stopColor={C.amz} stopOpacity={0}/></linearGradient>
                    <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.flip} stopOpacity={.2}/><stop offset="95%" stopColor={C.flip} stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                  <XAxis dataKey="date" tick={{fill:C.muted,fontSize:10,fontFamily:"'Space Mono'"}} tickLine={false} axisLine={false} interval={20}/>
                  <YAxis tick={{fill:C.muted,fontSize:10}} tickLine={false} axisLine={false} tickFormatter={v=>"₹"+(v/1000).toFixed(0)+"k"}/>
                  <Tooltip formatter={(v,n)=>[inr(v),n]} contentStyle={{background:C.bg,border:`1px solid ${C.border}`,fontFamily:"'Space Mono'",fontSize:11}}/>
                  <Legend wrapperStyle={{fontFamily:"'Space Mono'",fontSize:11,paddingTop:10}}/>
                  <Area type="monotone" dataKey="amazon" name="Amazon Revenue" stroke={C.amz} strokeWidth={2.5} fill="url(#ra)" dot={false}/>
                  <Area type="monotone" dataKey="flipkart" name="Flipkart Revenue" stroke={C.flip} strokeWidth={2.5} fill="url(#rf)" dot={false}/>
                </AreaChart>
              </ResponsiveContainer>
            </Panel>
          </div>
        )}

        {/* ══ TAB 3: MARKDOWN ANALYSIS ══════════════════════════════════════ */}
        {tab===3&&(
          <div>
            <div style={{marginBottom:20}}>
              <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:800,margin:"0 0 4px"}}>✂️ Who Cuts Prices More Aggressively?</h2>
              <p style={{color:C.muted,fontSize:12,margin:0}}>Based on Phillips (2021), Chapter 12 — Markdown Management. Here we compare how deeply each platform cuts prices versus their pre-sale baseline.</p>
            </div>

            {/* Markdown depth bar chart — static, all products */}
            <Panel style={{marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Markdown Depth by Product — How Much Did Each Platform Cut?</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 14px"}}>Shows the biggest discount each platform gave compared to their pre-sale baseline. Deeper = more aggressive markdown.</p>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={MARKDOWN_DATA} margin={{top:5,right:20,left:10,bottom:10}} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                  <XAxis dataKey="product" tick={{fill:C.muted,fontSize:11,fontFamily:"'Space Mono'"}} tickLine={false} axisLine={false}/>
                  <YAxis tick={{fill:C.muted,fontSize:10}} tickLine={false} axisLine={false} tickFormatter={v=>v+"%"}/>
                  <Tooltip formatter={(v,n)=>[v.toFixed(1)+"%",n]} contentStyle={{background:C.bg,border:`1px solid ${C.border}`,fontFamily:"'Space Mono'",fontSize:11}}/>
                  <Legend wrapperStyle={{fontFamily:"'Space Mono'",fontSize:11,paddingTop:10}}/>
                  <Bar dataKey="amzDiscount" name="Amazon Max Discount %" fill={C.amz} radius={[4,4,0,0]}/>
                  <Bar dataKey="flipDiscount" name="Flipkart Max Discount %" fill={C.flip} radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </Panel>

            {/* Daily price gap — reactive to prod */}
            <Panel style={{marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Daily Price Gap — {ICONS[prod]} {prod}</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 14px"}}>How much the two platforms differed in price each day. Big spikes = one platform slashed prices while the other held firm.</p>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData} margin={{top:5,right:20,left:10,bottom:5}}>
                  <defs>
                    <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.red} stopOpacity={.3}/><stop offset="95%" stopColor={C.red} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
                  <XAxis dataKey="date" tick={{fill:C.muted,fontSize:10}} tickLine={false} axisLine={false} interval={20}/>
                  <YAxis tick={{fill:C.muted,fontSize:10}} tickLine={false} axisLine={false} tickFormatter={v=>"₹"+v}/>
                  <Tooltip formatter={v=>[inr(v),"Price Gap"]} contentStyle={{background:C.bg,border:`1px solid ${C.border}`,fontFamily:"'Space Mono'",fontSize:11}}/>
                  <Area type="monotone" dataKey="spread" name="Price Gap" stroke={C.red} strokeWidth={2} fill="url(#gs)" dot={false}/>
                </AreaChart>
              </ResponsiveContainer>
              {/* Stats — all from chartData which is prod-reactive */}
              <div style={{marginTop:12,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                <div style={{background:`${C.red}0a`,border:`1px solid ${C.red}25`,borderRadius:8,padding:"10px 12px",textAlign:"center"}}>
                  <div style={{fontSize:16,fontWeight:800,color:C.red,fontFamily:"'Sora',sans-serif"}}>{inr(stats.maxSpread)}</div>
                  <div style={{fontSize:9,color:C.muted}}>Biggest single-day gap</div>
                  <div style={{fontSize:8,color:C.dim,marginTop:2}}>{stats.maxSpreadDate}</div>
                </div>
                <div style={{background:`${C.gold}0a`,border:`1px solid ${C.gold}25`,borderRadius:8,padding:"10px 12px",textAlign:"center"}}>
                  <div style={{fontSize:16,fontWeight:800,color:C.gold,fontFamily:"'Sora',sans-serif"}}>{inr(stats.avgSpread)}</div>
                  <div style={{fontSize:9,color:C.muted}}>Average daily gap</div>
                </div>
                <div style={{background:`${C.green}0a`,border:`1px solid ${C.green}25`,borderRadius:8,padding:"10px 12px",textAlign:"center"}}>
                  <div style={{fontSize:16,fontWeight:800,color:C.green,fontFamily:"'Sora',sans-serif"}}>{Math.round((stats.avgSpread/((stats.amzAvg+stats.flipAvg)/2))*100)}%</div>
                  <div style={{fontSize:9,color:C.muted}}>Avg gap as % of price</div>
                </div>
              </div>
            </Panel>

            <Panel>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 14px"}}>Sale Event Timeline — All Major Markdowns</h3>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                  <thead><tr style={{borderBottom:`2px solid ${C.border}`}}>
                    {["Platform","Sale Event","When","Duration","Hero Product","Insight"].map(h=>(
                      <th key={h} style={{padding:"8px 12px",textAlign:"left",fontSize:10,color:C.muted,letterSpacing:1,fontWeight:700}}>{h.toUpperCase()}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {[
                      {plat:"Amazon",pc:C.amz,ev:"Great Indian Festival",when:"Oct 5–24",dur:"20 days",hero:"Boat Headphones",ins:"Deepest cut: 24% off. Targets festive shoppers."},
                      {plat:"Flipkart",pc:C.flip,ev:"Big Billion Days",when:"Oct 5–14",dur:"10 days",hero:"Philips Shaver",ins:"Deepest cut: 50% off. Short burst, huge discount."},
                      {plat:"Amazon",pc:C.amz,ev:"Black Friday Sale",when:"Nov 20–30",dur:"11 days",hero:"Samsung Charger",ins:"24% off charger. Appeals to global shopping trend."},
                      {plat:"Flipkart",pc:C.flip,ev:"Black Friday Sale",when:"Nov 24–30",dur:"7 days",hero:"All Products",ins:"Follows Amazon by 4 days — reactive, not predictive."},
                      {plat:"Amazon",pc:C.amz,ev:"Republic Day Sale",when:"Jan 15–24",dur:"10 days",hero:"Boat Headphones",ins:"12% cut. Leverages national holiday shopping."},
                      {plat:"Flipkart",pc:C.flip,ev:"Republic Day Sale",when:"Jan 15–24",dur:"10 days",hero:"All Products",ins:"Same event, same dates — but independent decisions."},
                    ].map((r,i)=>(
                      <tr key={i} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?"rgba(26,37,64,.1)":"transparent"}}>
                        <td style={{padding:"10px 12px"}}><span style={{background:`${r.pc}20`,color:r.pc,padding:"3px 8px",borderRadius:12,fontSize:10,fontWeight:700}}>{r.plat}</span></td>
                        <td style={{padding:"10px 12px",fontWeight:700,fontFamily:"'Sora',sans-serif",fontSize:11}}>{r.ev}</td>
                        <td style={{padding:"10px 12px",color:C.gold,fontSize:11}}>{r.when}</td>
                        <td style={{padding:"10px 12px",color:C.muted}}>{r.dur}</td>
                        <td style={{padding:"10px 12px",color:C.teal}}>{r.hero}</td>
                        <td style={{padding:"10px 12px",color:C.muted,fontSize:10}}>{r.ins}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </div>
        )}

        {/* ══ TAB 4: SEGMENTATION ═══════════════════════════════════════════ */}
        {tab===4&&(
          <div>
            <div style={{marginBottom:20}}>
              <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:800,margin:"0 0 4px"}}>🎯 Different Platforms, Different Customers</h2>
              <p style={{color:C.muted,fontSize:12,margin:0}}>Phillips (2021), Chapter 6 — Price Differentiation: The fact that platforms price differently is deliberate. They target different customer segments with different willingness to pay.</p>
            </div>

            {/* Radar chart — uses pre-computed RADAR_DATA (actual discount depths) */}
            <Panel style={{marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Platform Aggressiveness by Product — Max Discount Depth (%)</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 14px"}}>Shows actual maximum discount depth from baseline price. Bigger area = more aggressive discounting. Numbers on chart match those in the summary below.</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={RADAR_DATA}>
                    <PolarGrid stroke={C.border}/>
                    <PolarAngleAxis dataKey="product" tick={{fill:C.muted,fontSize:11,fontFamily:"'Space Mono'"}}/>
                    <Radar name="Amazon Discount %" dataKey="Amazon Discount %" stroke={C.amz} fill={C.amz} fillOpacity={0.25}/>
                    <Radar name="Flipkart Discount %" dataKey="Flipkart Discount %" stroke={C.flip} fill={C.flip} fillOpacity={0.25}/>
                    <Legend wrapperStyle={{fontFamily:"'Space Mono'",fontSize:10}}/>
                    <Tooltip formatter={(v,n)=>[v.toFixed(1)+"%",n]} contentStyle={{background:C.bg,border:`1px solid ${C.border}`,fontFamily:"'Space Mono'",fontSize:11}}/>
                  </RadarChart>
                </ResponsiveContainer>
                <div>
                  <h4 style={{fontFamily:"'Sora',sans-serif",fontSize:13,fontWeight:700,margin:"0 0 12px",color:C.purple}}>What the chart tells us:</h4>
                  {[
                    {p:"Philips Shaver",amz:36.8,flip:50.0,insight:"Flipkart's BBD dominates with 50% off vs Amazon's 36.8%",col:C.flip},
                    {p:"Wipro SmartPlug",amz:15.8,flip:55.8,insight:"Flipkart goes far deeper (55.8% off) vs Amazon's 15.8%",col:C.flip},
                    {p:"Boat Headphones",amz:12.0,flip:20.0,insight:"Flipkart leads here too (20% vs Amazon's 12%)",col:C.flip},
                    {p:"Samsung Charger",amz:25.0,flip:35.3,insight:"Flipkart again deeper: 35.3% vs Amazon's 25%",col:C.flip},
                    {p:"Logitech Mouse",amz:6.2,flip:15.4,insight:"Both modest — Flipkart 15.4%, Amazon only 6.2%",col:C.muted},
                  ].map((r,i)=>(
                    <div key={i} style={{display:"flex",gap:8,padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
                      <span style={{width:6,height:6,borderRadius:"50%",background:r.col,flexShrink:0,marginTop:5}}/>
                      <div>
                        <div style={{fontSize:11,fontWeight:700,color:C.text,fontFamily:"'Sora',sans-serif"}}>{r.p}</div>
                        <div style={{fontSize:10,color:C.muted}}>AMZ: {r.amz}% · Flip: {r.flip}% — {r.insight}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>

            {/* WTP zones — using actual min/max from Excel data */}
            <Panel>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Implied Willingness-to-Pay (WTP) Zones — Phillips Ch.3</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 14px"}}>The price range from minimum observed (floor price during sales) to maximum observed (peak or baseline price) shows the range of customer willingness to pay on each platform.</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10}}>
                {PRODS.map(p=>{
                  const wtp=WTP_ZONES[p];
                  const amzRange=wtp.amzMax-wtp.amzMin;
                  const flipRange=wtp.flipMax-wtp.flipMin;
                  const amzFill=Math.round((wtp.amzMax-wtp.amzMin)/wtp.amzMax*100);
                  const flipFill=Math.round((wtp.flipMax-wtp.flipMin)/wtp.flipMax*100);
                  return(
                    <div key={p} style={{background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,padding:"12px 14px"}}>
                      <div style={{fontSize:14,marginBottom:4}}>{ICONS[p]}</div>
                      <div style={{fontSize:11,fontWeight:700,color:C.text,fontFamily:"'Sora',sans-serif",marginBottom:8}}>{p}</div>
                      <div style={{marginBottom:8}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:C.muted,marginBottom:3}}>
                          <span style={{color:C.amz}}>Amazon WTP Range</span><span style={{color:C.amz}}>{inr(amzRange)}</span>
                        </div>
                        <div style={{height:5,background:C.border,borderRadius:3,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${amzFill}%`,background:C.amz,borderRadius:3}}/>
                        </div>
                      </div>
                      <div style={{marginBottom:8}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:C.muted,marginBottom:3}}>
                          <span style={{color:C.flip}}>Flipkart WTP Range</span><span style={{color:C.flip}}>{inr(flipRange)}</span>
                        </div>
                        <div style={{height:5,background:C.border,borderRadius:3,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${flipFill}%`,background:C.flip,borderRadius:3}}/>
                        </div>
                      </div>
                      <div style={{fontSize:10,color:C.muted,lineHeight:1.8}}>
                        <span style={{color:C.amz}}>AMZ:</span> {inr(wtp.amzMin)} – {inr(wtp.amzMax)}<br/>
                        <span style={{color:C.flip}}>Flip:</span> {inr(wtp.flipMin)} – {inr(wtp.flipMax)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </div>
        )}

        {/* ══ TAB 5: PLAYBOOK ══════════════════════════════════════════════ */}
        {tab===5&&(
          <div>
            <div style={{marginBottom:20}}>
              <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:800,margin:"0 0 4px"}}>📋 So What Should You Actually Do?</h2>
              <p style={{color:C.muted,fontSize:12,margin:0}}>Since Amazon and Flipkart price independently, you have more freedom than you think. Here's a clear, step-by-step action plan for sellers and brands.</p>
            </div>

            <div style={{background:"linear-gradient(135deg,#0f1a2e,#0a1220)",border:`1px solid ${C.green}30`,borderRadius:14,padding:"20px 24px",marginBottom:20,display:"flex",gap:14,alignItems:"flex-start"}}>
              <span style={{fontSize:32}}>🔑</span>
              <div>
                <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:15,fontWeight:800,margin:"0 0 6px",color:C.green}}>The Core Finding That Drives Everything</h3>
                <p style={{fontSize:12,color:C.muted,margin:0,lineHeight:1.9}}>Amazon's prices do NOT predict Flipkart's, and vice versa. The platforms pursue <strong style={{color:C.text}}>Portfolio-Level Revenue Maximisation</strong> — each optimising their own customer base. This means <strong style={{color:C.green}}>you can run different pricing strategies on each platform simultaneously</strong> without triggering a price war.</p>
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16,marginBottom:20}}>
              {[
                {
                  id:0,who:"For 3rd Party Sellers",icon:"🏪",color:C.purple,
                  headline:"Decouple your prices. Attack on Amazon first, hold on Flipkart.",
                  steps:["When Amazon's Great Indian Festival starts → immediately list at Amazon lowest price","Keep Flipkart at your normal price (don't follow automatically)","After GIF ends → raise Amazon back, consider a Flipkart-exclusive deal during BBD","Use the 4-day Black Friday delay as evidence: Flipkart waited, didn't react instantly"],
                  pros:["Captures peak-season buyers on both platforms","No price war risk (proven by Granger test)","Protects margins on at least one platform at all times"],
                  cons:["Needs real-time monitoring of sale dates","Amazon buy-box competition at low prices","May confuse customers who compare both platforms"],
                  score:"8/10",target:"Boat Headphones, Samsung Charger (highest spread)",
                },
                {
                  id:1,who:"For Brands & Manufacturers",icon:"🏷️",color:C.green,
                  headline:"Create platform-exclusive bundles. Segment your product line.",
                  steps:["Launch 'Shaver + Blade Bundle' exclusively on Flipkart during BBD (₹1,200 vs standalone ₹1,600)","On Amazon, maintain the standard product at ₹1,400 for GIF with 0% EMI","Different SKU codes for each platform = cleaner data = no direct comparison","Use Flipkart's EMI push for high-ticket items (Boat Headphones on 0% EMI)"],
                  pros:["No retaliatory price crash (confirmed by null result)","Captures both premium and budget segments","Bundle pricing feels like a deal without deep discounting"],
                  cons:["Bundle SKU management is complex","Platform terms may restrict exclusivity","Requires strong brand governance"],
                  score:"9/10",target:"Philips Shaver, Wipro SmartPlug (segment mismatch observed)",
                },
              ].map(s=>(
                <div key={s.id} className="ch" onClick={()=>setActiveCard(activeCard===s.id?null:s.id)}
                  style={{background:C.panel,border:`${activeCard===s.id?"2":"1"}px solid ${activeCard===s.id?s.color:C.border}`,borderRadius:16,padding:"22px",cursor:"pointer",transition:"all .2s"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                    <Tag color={s.color}>{s.who}</Tag>
                    <span style={{fontSize:22}}>{s.icon}</span>
                  </div>
                  <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:800,margin:"0 0 10px",color:s.color,lineHeight:1.4}}>{s.headline}</h3>
                  {activeCard===s.id&&(
                    <div>
                      <div style={{marginBottom:14}}>
                        <div style={{fontSize:11,fontWeight:700,color:C.text,marginBottom:8}}>📋 Step-by-Step:</div>
                        {s.steps.map((step,i)=>(
                          <div key={i} style={{display:"flex",gap:8,marginBottom:6,alignItems:"flex-start"}}>
                            <span style={{background:s.color,color:"#06080f",borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,flexShrink:0,marginTop:1}}>{i+1}</span>
                            <span style={{fontSize:11,color:C.muted,lineHeight:1.7}}>{step}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
                        <div style={{background:`${C.green}09`,border:`1px solid ${C.green}25`,borderRadius:8,padding:"10px 12px"}}>
                          <div style={{fontSize:10,fontWeight:700,color:C.green,marginBottom:6}}>✅ ADVANTAGES</div>
                          {s.pros.map(p=><div key={p} style={{fontSize:10,color:C.muted,padding:"2px 0",borderBottom:`1px solid ${C.border}33`}}>+ {p}</div>)}
                        </div>
                        <div style={{background:`${C.red}09`,border:`1px solid ${C.red}25`,borderRadius:8,padding:"10px 12px"}}>
                          <div style={{fontSize:10,fontWeight:700,color:C.red,marginBottom:6}}>⚠️ RISKS</div>
                          {s.cons.map(c=><div key={c} style={{fontSize:10,color:C.muted,padding:"2px 0",borderBottom:`1px solid ${C.border}33`}}>- {c}</div>)}
                        </div>
                      </div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:`${s.color}09`,borderRadius:8,padding:"10px 14px"}}>
                        <span style={{fontSize:11,color:s.color,fontWeight:700}}>Feasibility: {s.score}</span>
                        <span style={{fontSize:10,color:C.muted}}>Best for: {s.target}</span>
                      </div>
                    </div>
                  )}
                  <div style={{textAlign:"center",marginTop:activeCard===s.id?14:0,fontSize:10,color:s.color}}>
                    {activeCard===s.id?"▲ Collapse":"▼ Click to see full plan"}
                  </div>
                </div>
              ))}
            </div>

            <Panel style={{marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:14,fontWeight:700,margin:"0 0 6px"}}>Quick-Reference Decision Matrix</h3>
              <p style={{fontSize:11,color:C.muted,margin:"0 0 14px"}}>For each product, which platform to be aggressive on, and why.</p>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                  <thead><tr style={{borderBottom:`2px solid ${C.border}`}}>
                    {["Product","Go Aggressive On","Hold Margin On","Best Sale Window","Max Gap","Risk"].map(h=>(
                      <th key={h} style={{padding:"8px 12px",textAlign:"left",fontSize:10,color:C.muted,letterSpacing:1,fontWeight:700}}>{h.toUpperCase()}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {[
                      {p:"Boat Headphones",agg:"Amazon (GIF)",hold:"Flipkart",window:"Oct 5–24",opp:"₹800",risk:"LOW",rc:C.green},
                      {p:"Philips Shaver",agg:"Flipkart (BBD)",hold:"Amazon",window:"Oct 5–14",opp:"₹500",risk:"LOW",rc:C.green},
                      {p:"Wipro SmartPlug",agg:"Flipkart (BBD)",hold:"Amazon",window:"Oct 5–14",opp:"₹420",risk:"MED",rc:C.gold},
                      {p:"Samsung Charger",agg:"Amazon (BF)",hold:"Flipkart",window:"Nov 20–30",opp:"₹390",risk:"MED",rc:C.gold},
                      {p:"Logitech Mouse",agg:"Either Platform",hold:"—",window:"Any",opp:"₹250",risk:"HIGH",rc:C.red},
                    ].map((r,i)=>(
                      <tr key={i} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?"rgba(26,37,64,.1)":"transparent"}}>
                        <td style={{padding:"10px 12px",fontWeight:700,fontFamily:"'Sora',sans-serif"}}>{ICONS[r.p]} {r.p}</td>
                        <td style={{padding:"10px 12px",color:C.gold}}>{r.agg}</td>
                        <td style={{padding:"10px 12px",color:C.muted}}>{r.hold}</td>
                        <td style={{padding:"10px 12px",color:C.teal}}>{r.window}</td>
                        <td style={{padding:"10px 12px",color:C.green,fontWeight:700}}>{r.opp}</td>
                        <td style={{padding:"10px 12px"}}><span style={{background:`${r.rc}18`,color:r.rc,padding:"2px 8px",borderRadius:12,fontSize:10,fontWeight:700}}>{r.risk}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>

            <div style={{background:"linear-gradient(135deg,#060810,#0a121e)",border:`1px solid ${C.border}`,borderRadius:14,padding:"22px 26px",textAlign:"center"}}>
              <div style={{fontSize:32,marginBottom:10}}>🏆</div>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:18,fontWeight:900,margin:"0 0 8px",background:`linear-gradient(90deg,${C.amz},${C.flip})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>The Bottom Line</h3>
              <p style={{color:C.muted,fontSize:12,maxWidth:640,margin:"0 auto 16px",lineHeight:2}}>Amazon and Flipkart are <strong style={{color:C.text}}>not fighting each other</strong> — they're each serving their own loyal customer base. For sellers, this means <strong style={{color:C.green}}>pricing freedom across two massive distribution channels</strong>. Use it strategically, not reactively.</p>
              <div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}>
                {["168 Days · 5 SKUs · Real Data","Granger Causality Tested","Phillips (2021) Ch.3,5,6,12 Applied","₹800 Max Spread Captured","2 Actionable Strategies"].map(t=>(
                  <span key={t} style={{fontSize:10,color:C.muted,background:"rgba(255,255,255,.04)",padding:"5px 12px",borderRadius:20,border:`1px solid ${C.border}`}}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{borderTop:`1px solid ${C.border}`,padding:"14px 28px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,fontSize:9,color:C.dim}}>
        <span>IIM Visakhapatnam · OPRM Group 5 · Rushikesh · Aditya · Harsh · Shubham · Vaibhav · Likitha</span>
        <span>Reference: Phillips, R.L. (2021) Pricing & Revenue Optimization, 2nd Ed. · Data: Oct 2025–Mar 2026 · n=168</span>
      </div>
    </div>
  );
}
