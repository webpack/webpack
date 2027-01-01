"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */
/** @typedef {{ start: i32, end: i32 }} Span */

class Wide {
	constructor() {
		/** @type {i32} */
		this.f0 = 0;
		/** @type {i32} */
		this.f1 = 1;
		/** @type {i32} */
		this.f2 = 2;
		/** @type {i32} */
		this.f3 = 3;
		/** @type {i32} */
		this.f4 = 4;
		/** @type {i32} */
		this.f5 = 5;
		/** @type {i32} */
		this.f6 = 6;
		/** @type {i32} */
		this.f7 = 7;
		/** @type {i32} */
		this.f8 = 8;
		/** @type {i32} */
		this.f9 = 9;
		/** @type {i32} */
		this.f10 = 10;
		/** @type {i32} */
		this.f11 = 11;
		/** @type {i32} */
		this.f12 = 12;
		/** @type {i32} */
		this.f13 = 13;
		/** @type {i32} */
		this.f14 = 14;
		/** @type {i32} */
		this.f15 = 15;
		/** @type {i32} */
		this.f16 = 16;
		/** @type {i32} */
		this.f17 = 17;
		/** @type {i32} */
		this.f18 = 18;
		/** @type {i32} */
		this.f19 = 19;
		/** @type {i32} */
		this.f20 = 20;
		/** @type {i32} */
		this.f21 = 21;
		/** @type {i32} */
		this.f22 = 22;
		/** @type {i32} */
		this.f23 = 23;
		/** @type {i32} */
		this.f24 = 24;
		/** @type {i32} */
		this.f25 = 25;
		/** @type {i32} */
		this.f26 = 26;
		/** @type {i32} */
		this.f27 = 27;
		/** @type {i32} */
		this.f28 = 28;
		/** @type {i32} */
		this.f29 = 29;
		/** @type {i32} */
		this.f30 = 30;
		/** @type {i32} */
		this.f31 = 31;
		/** @type {i32} */
		this.f32 = 32;
		/** @type {i32} */
		this.f33 = 33;
		/** @type {i32} */
		this.f34 = 34;
		/** @type {i32} */
		this.f35 = 35;
		/** @type {i32} */
		this.f36 = 36;
		/** @type {i32} */
		this.f37 = 37;
		/** @type {i32} */
		this.f38 = 38;
		/** @type {i32} */
		this.f39 = 39;
		/** @type {i32} */
		this.f40 = 40;
		/** @type {i32} */
		this.f41 = 41;
		/** @type {i32} */
		this.f42 = 42;
		/** @type {i32} */
		this.f43 = 43;
		/** @type {i32} */
		this.f44 = 44;
		/** @type {i32} */
		this.f45 = 45;
		/** @type {i32} */
		this.f46 = 46;
		/** @type {i32} */
		this.f47 = 47;
		/** @type {i32} */
		this.f48 = 48;
		/** @type {i32} */
		this.f49 = 49;
		/** @type {i32} */
		this.f50 = 50;
		/** @type {i32} */
		this.f51 = 51;
		/** @type {i32} */
		this.f52 = 52;
		/** @type {i32} */
		this.f53 = 53;
		/** @type {i32} */
		this.f54 = 54;
		/** @type {i32} */
		this.f55 = 55;
		/** @type {i32} */
		this.f56 = 56;
		/** @type {i32} */
		this.f57 = 57;
		/** @type {i32} */
		this.f58 = 58;
		/** @type {i32} */
		this.f59 = 59;
		/** @type {i32} */
		this.f60 = 60;
		/** @type {i32} */
		this.f61 = 61;
		/** @type {i32} */
		this.f62 = 62;
		/** @type {i32} */
		this.f63 = 63;
		/** @type {i32} */
		this.f64 = 64;
		/** @type {i32} */
		this.f65 = 65;
		/** @type {i32} */
		this.f66 = 66;
		/** @type {i32} */
		this.f67 = 67;
		/** @type {i32} */
		this.f68 = 68;
		/** @type {i32} */
		this.f69 = 69;
		/** @type {i32} */
		this.f70 = 70;
		/** @type {i32} */
		this.f71 = 71;
		/** @type {i32} */
		this.f72 = 72;
		/** @type {i32} */
		this.f73 = 73;
		/** @type {i32} */
		this.f74 = 74;
		/** @type {i32} */
		this.f75 = 75;
		/** @type {i32} */
		this.f76 = 76;
		/** @type {i32} */
		this.f77 = 77;
		/** @type {i32} */
		this.f78 = 78;
		/** @type {i32} */
		this.f79 = 79;
		/** @type {i32} */
		this.f80 = 80;
		/** @type {i32} */
		this.f81 = 81;
		/** @type {i32} */
		this.f82 = 82;
		/** @type {i32} */
		this.f83 = 83;
		/** @type {i32} */
		this.f84 = 84;
		/** @type {i32} */
		this.f85 = 85;
		/** @type {i32} */
		this.f86 = 86;
		/** @type {i32} */
		this.f87 = 87;
		/** @type {i32} */
		this.f88 = 88;
		/** @type {i32} */
		this.f89 = 89;
		/** @type {i32} */
		this.f90 = 90;
		/** @type {i32} */
		this.f91 = 91;
		/** @type {i32} */
		this.f92 = 92;
		/** @type {i32} */
		this.f93 = 93;
		/** @type {i32} */
		this.f94 = 94;
		/** @type {i32} */
		this.f95 = 95;
		/** @type {i32} */
		this.f96 = 96;
		/** @type {i32} */
		this.f97 = 97;
		/** @type {i32} */
		this.f98 = 98;
		/** @type {i32} */
		this.f99 = 99;
		/** @type {i32} */
		this.f100 = 100;
		/** @type {i32} */
		this.f101 = 101;
		/** @type {i32} */
		this.f102 = 102;
		/** @type {i32} */
		this.f103 = 103;
		/** @type {i32} */
		this.f104 = 104;
		/** @type {i32} */
		this.f105 = 105;
		/** @type {i32} */
		this.f106 = 106;
		/** @type {i32} */
		this.f107 = 107;
		/** @type {i32} */
		this.f108 = 108;
		/** @type {i32} */
		this.f109 = 109;
		/** @type {i32} */
		this.f110 = 110;
		/** @type {i32} */
		this.f111 = 111;
		/** @type {i32} */
		this.f112 = 112;
		/** @type {i32} */
		this.f113 = 113;
		/** @type {i32} */
		this.f114 = 114;
		/** @type {i32} */
		this.f115 = 115;
		/** @type {i32} */
		this.f116 = 116;
		/** @type {i32} */
		this.f117 = 117;
		/** @type {i32} */
		this.f118 = 118;
		/** @type {i32} */
		this.f119 = 119;
		/** @type {i32} */
		this.f120 = 120;
		/** @type {i32} */
		this.f121 = 121;
		/** @type {i32} */
		this.f122 = 122;
		/** @type {i32} */
		this.f123 = 123;
		/** @type {i32} */
		this.f124 = 124;
		/** @type {i32} */
		this.f125 = 125;
		/** @type {i32} */
		this.f126 = 126;
		/** @type {i32} */
		this.f127 = 127;
		/** @type {i32} */
		this.f128 = 128;
		/** @type {i32} */
		this.f129 = 129;
		/** @type {i32} */
		this.f130 = 130;
		/** @type {i32} */
		this.f131 = 131;
		/** @type {i32} */
		this.f132 = 132;
		/** @type {i32} */
		this.f133 = 133;
		/** @type {i32} */
		this.f134 = 134;
		/** @type {i32} */
		this.f135 = 135;
		/** @type {i32} */
		this.f136 = 136;
		/** @type {i32} */
		this.f137 = 137;
		/** @type {i32} */
		this.f138 = 138;
		/** @type {i32} */
		this.f139 = 139;
		/** @type {i32} */
		this.f140 = 140;
		/** @type {i32} */
		this.f141 = 141;
		/** @type {i32} */
		this.f142 = 142;
		/** @type {i32} */
		this.f143 = 143;
		/** @type {i32} */
		this.f144 = 144;
		/** @type {i32} */
		this.f145 = 145;
		/** @type {i32} */
		this.f146 = 146;
		/** @type {i32} */
		this.f147 = 147;
		/** @type {i32} */
		this.f148 = 148;
		/** @type {i32} */
		this.f149 = 149;
		/** @type {i32} */
		this.f150 = 150;
		/** @type {i32} */
		this.f151 = 151;
		/** @type {i32} */
		this.f152 = 152;
		/** @type {i32} */
		this.f153 = 153;
		/** @type {i32} */
		this.f154 = 154;
		/** @type {i32} */
		this.f155 = 155;
		/** @type {i32} */
		this.f156 = 156;
		/** @type {i32} */
		this.f157 = 157;
		/** @type {i32} */
		this.f158 = 158;
		/** @type {i32} */
		this.f159 = 159;
		/** @type {i32} */
		this.f160 = 160;
		/** @type {i32} */
		this.f161 = 161;
		/** @type {i32} */
		this.f162 = 162;
		/** @type {i32} */
		this.f163 = 163;
		/** @type {i32} */
		this.f164 = 164;
		/** @type {i32} */
		this.f165 = 165;
		/** @type {i32} */
		this.f166 = 166;
		/** @type {i32} */
		this.f167 = 167;
		/** @type {i32} */
		this.f168 = 168;
		/** @type {i32} */
		this.f169 = 169;
		/** @type {i32} */
		this.f170 = 170;
		/** @type {i32} */
		this.f171 = 171;
		/** @type {i32} */
		this.f172 = 172;
		/** @type {i32} */
		this.f173 = 173;
		/** @type {i32} */
		this.f174 = 174;
		/** @type {i32} */
		this.f175 = 175;
		/** @type {i32} */
		this.f176 = 176;
		/** @type {i32} */
		this.f177 = 177;
		/** @type {i32} */
		this.f178 = 178;
		/** @type {i32} */
		this.f179 = 179;
		/** @type {i32} */
		this.f180 = 180;
		/** @type {i32} */
		this.f181 = 181;
		/** @type {i32} */
		this.f182 = 182;
		/** @type {i32} */
		this.f183 = 183;
		/** @type {i32} */
		this.f184 = 184;
		/** @type {i32} */
		this.f185 = 185;
		/** @type {i32} */
		this.f186 = 186;
		/** @type {i32} */
		this.f187 = 187;
		/** @type {i32} */
		this.f188 = 188;
		/** @type {i32} */
		this.f189 = 189;
		/** @type {i32} */
		this.f190 = 190;
		/** @type {i32} */
		this.f191 = 191;
		/** @type {i32} */
		this.f192 = 192;
		/** @type {i32} */
		this.f193 = 193;
		/** @type {i32} */
		this.f194 = 194;
		/** @type {i32} */
		this.f195 = 195;
		/** @type {i32} */
		this.f196 = 196;
		/** @type {i32} */
		this.f197 = 197;
		/** @type {i32} */
		this.f198 = 198;
		/** @type {i32} */
		this.f199 = 199;
		/** @type {i32} */
		this.f200 = 200;
		/** @type {i32} */
		this.f201 = 201;
		/** @type {i32} */
		this.f202 = 202;
		/** @type {i32} */
		this.f203 = 203;
		/** @type {i32} */
		this.f204 = 204;
		/** @type {i32} */
		this.f205 = 205;
		/** @type {i32} */
		this.f206 = 206;
		/** @type {i32} */
		this.f207 = 207;
		/** @type {i32} */
		this.f208 = 208;
		/** @type {i32} */
		this.f209 = 209;
		/** @type {i32} */
		this.f210 = 210;
		/** @type {i32} */
		this.f211 = 211;
		/** @type {i32} */
		this.f212 = 212;
		/** @type {i32} */
		this.f213 = 213;
		/** @type {i32} */
		this.f214 = 214;
		/** @type {i32} */
		this.f215 = 215;
		/** @type {i32} */
		this.f216 = 216;
		/** @type {i32} */
		this.f217 = 217;
		/** @type {i32} */
		this.f218 = 218;
		/** @type {i32} */
		this.f219 = 219;
		/** @type {i32} */
		this.f220 = 220;
		/** @type {i32} */
		this.f221 = 221;
		/** @type {i32} */
		this.f222 = 222;
		/** @type {i32} */
		this.f223 = 223;
		/** @type {i32} */
		this.f224 = 224;
		/** @type {i32} */
		this.f225 = 225;
		/** @type {i32} */
		this.f226 = 226;
		/** @type {i32} */
		this.f227 = 227;
		/** @type {i32} */
		this.f228 = 228;
		/** @type {i32} */
		this.f229 = 229;
		/** @type {i32} */
		this.f230 = 230;
		/** @type {i32} */
		this.f231 = 231;
		/** @type {i32} */
		this.f232 = 232;
		/** @type {i32} */
		this.f233 = 233;
		/** @type {i32} */
		this.f234 = 234;
		/** @type {i32} */
		this.f235 = 235;
		/** @type {i32} */
		this.f236 = 236;
		/** @type {i32} */
		this.f237 = 237;
		/** @type {i32} */
		this.f238 = 238;
		/** @type {i32} */
		this.f239 = 239;
		/** @type {i32} */
		this.f240 = 240;
		/** @type {i32} */
		this.f241 = 241;
		/** @type {i32} */
		this.f242 = 242;
		/** @type {i32} */
		this.f243 = 243;
		/** @type {i32} */
		this.f244 = 244;
		/** @type {i32} */
		this.f245 = 245;
		/** @type {i32} */
		this.f246 = 246;
		/** @type {i32} */
		this.f247 = 247;
		/** @type {i32} */
		this.f248 = 248;
		/** @type {i32} */
		this.f249 = 249;
		/** @type {i32} */
		this.f250 = 250;
		/** @type {i32} */
		this.f251 = 251;
		/** @type {i32} */
		this.f252 = 252;
		/** @type {i32} */
		this.f253 = 253;
		/** @type {i32} */
		this.f254 = 254;
		/** @type {i32} */
		this.f255 = 255;
		/** @type {i32} */
		this.f256 = 256;
		/** @type {i32} */
		this.f257 = 257;
		/** @type {i32} */
		this.f258 = 258;
		/** @type {i32} */
		this.f259 = 259;
		/** @type {i32} */
		this.f260 = 260;
		/** @type {i32} */
		this.f261 = 261;
		/** @type {i32} */
		this.f262 = 262;
		/** @type {i32} */
		this.f263 = 263;
		/** @type {i32} */
		this.f264 = 264;
		/** @type {i32} */
		this.f265 = 265;
		/** @type {i32} */
		this.f266 = 266;
		/** @type {i32} */
		this.f267 = 267;
		/** @type {i32} */
		this.f268 = 268;
		/** @type {i32} */
		this.f269 = 269;
		/** @type {i32} */
		this.f270 = 270;
		/** @type {i32} */
		this.f271 = 271;
		/** @type {i32} */
		this.f272 = 272;
		/** @type {i32} */
		this.f273 = 273;
		/** @type {i32} */
		this.f274 = 274;
		/** @type {i32} */
		this.f275 = 275;
		/** @type {i32} */
		this.f276 = 276;
		/** @type {i32} */
		this.f277 = 277;
		/** @type {i32} */
		this.f278 = 278;
		/** @type {i32} */
		this.f279 = 279;
		/** @type {i32} */
		this.f280 = 280;
		/** @type {i32} */
		this.f281 = 281;
		/** @type {i32} */
		this.f282 = 282;
		/** @type {i32} */
		this.f283 = 283;
		/** @type {i32} */
		this.f284 = 284;
		/** @type {i32} */
		this.f285 = 285;
		/** @type {i32} */
		this.f286 = 286;
		/** @type {i32} */
		this.f287 = 287;
		/** @type {i32} */
		this.f288 = 288;
		/** @type {i32} */
		this.f289 = 289;
		/** @type {i32} */
		this.f290 = 290;
		/** @type {i32} */
		this.f291 = 291;
		/** @type {i32} */
		this.f292 = 292;
		/** @type {i32} */
		this.f293 = 293;
		/** @type {i32} */
		this.f294 = 294;
		/** @type {i32} */
		this.f295 = 295;
		/** @type {i32} */
		this.f296 = 296;
		/** @type {i32} */
		this.f297 = 297;
		/** @type {i32} */
		this.f298 = 298;
		/** @type {i32} */
		this.f299 = 299;
	}

	/**
	 * @returns {i32} some of its fields together
	 */
	sum() {
		return this.f0 + this.f199 + this.f256 + this.f299;
	}
}

class Wider extends Wide {
	constructor() {
		super();
		/** @type {string} */
		this.name = "wider";
	}
}

/**
 * @returns {Wide} one
 */
function wide() {
	return new Wide();
}

/**
 * @param {Borrowed<Span | null | undefined>} span a span there may be none of
 * @returns {i32} how long it is, `-1` for none
 */
function lengthOf(span) {
	return span ? span.end - span.start : -1;
}

/**
 * @param {MutablyBorrowed<i32[] | null | undefined>} values numbers there may be none of
 * @param {i32} value what goes behind them
 * @returns {i32} how many there are
 */
function addTo(values, value) {
	if (!values) return 0;
	values.push(value);
	return values.length;
}

/**
 * @param {Map<string, i32> | null | undefined} table a table it takes over, there may be none of
 * @returns {i32} its values together, `-1` for none
 */
function totalOf(table) {
	if (!table) return -1;
	let count = 0;
	for (const [, value] of table) count += value;
	return count;
}

module.exports = { Wide, Wider, addTo, lengthOf, totalOf, wide };
