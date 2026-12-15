## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] ident[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] ident[40,41] whitespace[41,42] ident[42,43] whitespace[43,44] ident[44,45] whitespace[45,46] ident[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] ident[52,53] whitespace[53,54] ident[54,55] whitespace[55,56] ident[56,57] whitespace[57,58] ident[58,59] whitespace[59,60] ident[60,61] whitespace[61,62] ident[62,63] whitespace[63,64] ident[64,65] whitespace[65,66] ident[66,67] whitespace[67,68] ident[68,69] whitespace[69,70] ident[70,71] whitespace[71,72] ident[72,73] whitespace[73,74] ident[74,75] whitespace[75,76] ident[76,77] whitespace[77,78] ident[78,79] whitespace[79,80] ident[80,81] whitespace[81,82] ident[82,83] whitespace[83,84] ident[84,85] whitespace[85,86] ident[86,87] whitespace[87,88] ident[88,89] whitespace[89,90] ident[90,91] whitespace[91,92] ident[92,93] whitespace[93,94] ident[94,95] whitespace[95,96] ident[96,97] whitespace[97,98] ident[98,99] whitespace[99,100] ident[100,101] whitespace[101,102] ident[102,103] whitespace[103,104] ident[104,105] whitespace[105,106] ident[106,107] whitespace[107,108] ident[108,109] whitespace[109,110] ident[110,111] whitespace[111,112] ident[112,113] whitespace[113,114] ident[114,115] whitespace[115,116] ident[116,117] whitespace[117,118] ident[118,119] whitespace[119,120] ident[120,121] whitespace[121,122] ident[122,123] whitespace[123,124] ident[124,125] whitespace[125,126] ident[126,127] whitespace[127,128] ident[128,129] whitespace[129,130] ident[130,131] whitespace[131,132] ident[132,133] whitespace[133,134] ident[134,135] whitespace[135,136] ident[136,137] whitespace[137,138] ident[138,139] whitespace[139,140] ident[140,141] whitespace[141,142] ident[142,143] whitespace[143,144] ident[144,145] whitespace[145,146] ident[146,147] whitespace[147,148] ident[148,149] whitespace[149,150] ident[150,151] whitespace[151,152] ident[152,153] whitespace[153,154] ident[154,155] whitespace[155,156] ident[156,157] whitespace[157,158] ident[158,159] whitespace[159,160] ident[160,161] whitespace[161,162] ident[162,163] whitespace[163,164] ident[164,165] whitespace[165,166] ident[166,167] whitespace[167,168] ident[168,169] whitespace[169,170] ident[170,171] whitespace[171,172] ident[172,173] whitespace[173,174] ident[174,175] whitespace[175,176] ident[176,177] whitespace[177,178] ident[178,179] whitespace[179,180] ident[180,181] whitespace[181,182] ident[182,183] whitespace[183,184] ident[184,185] whitespace[185,186] ident[186,187] whitespace[187,188] ident[188,189] whitespace[189,190] ident[190,191] whitespace[191,192] ident[192,193] whitespace[193,194] ident[194,195] whitespace[195,196] ident[196,197] whitespace[197,198] ident[198,199] whitespace[199,200] ident[200,201] whitespace[201,202] left-curly-bracket[202,203] right-curly-bracket[203,204] end=204
```

## parses: tree

```
Stylesheet[0,204]
  rules: QualifiedRule[0,204] block[202,204]
    prelude[0]: Ident[0,1] value="z"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="z"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="z"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Ident[6,7] value="z"
    prelude[7]: Whitespace[7,8] value=" "
    prelude[8]: Ident[8,9] value="z"
    prelude[9]: Whitespace[9,10] value=" "
    prelude[10]: Ident[10,11] value="z"
    prelude[11]: Whitespace[11,12] value=" "
    prelude[12]: Ident[12,13] value="z"
    prelude[13]: Whitespace[13,14] value=" "
    prelude[14]: Ident[14,15] value="z"
    prelude[15]: Whitespace[15,16] value=" "
    prelude[16]: Ident[16,17] value="z"
    prelude[17]: Whitespace[17,18] value=" "
    prelude[18]: Ident[18,19] value="z"
    prelude[19]: Whitespace[19,20] value=" "
    prelude[20]: Ident[20,21] value="z"
    prelude[21]: Whitespace[21,22] value=" "
    prelude[22]: Ident[22,23] value="z"
    prelude[23]: Whitespace[23,24] value=" "
    prelude[24]: Ident[24,25] value="z"
    prelude[25]: Whitespace[25,26] value=" "
    prelude[26]: Ident[26,27] value="z"
    prelude[27]: Whitespace[27,28] value=" "
    prelude[28]: Ident[28,29] value="z"
    prelude[29]: Whitespace[29,30] value=" "
    prelude[30]: Ident[30,31] value="z"
    prelude[31]: Whitespace[31,32] value=" "
    prelude[32]: Ident[32,33] value="z"
    prelude[33]: Whitespace[33,34] value=" "
    prelude[34]: Ident[34,35] value="z"
    prelude[35]: Whitespace[35,36] value=" "
    prelude[36]: Ident[36,37] value="z"
    prelude[37]: Whitespace[37,38] value=" "
    prelude[38]: Ident[38,39] value="z"
    prelude[39]: Whitespace[39,40] value=" "
    prelude[40]: Ident[40,41] value="z"
    prelude[41]: Whitespace[41,42] value=" "
    prelude[42]: Ident[42,43] value="z"
    prelude[43]: Whitespace[43,44] value=" "
    prelude[44]: Ident[44,45] value="z"
    prelude[45]: Whitespace[45,46] value=" "
    prelude[46]: Ident[46,47] value="z"
    prelude[47]: Whitespace[47,48] value=" "
    prelude[48]: Ident[48,49] value="z"
    prelude[49]: Whitespace[49,50] value=" "
    prelude[50]: Ident[50,51] value="z"
    prelude[51]: Whitespace[51,52] value=" "
    prelude[52]: Ident[52,53] value="z"
    prelude[53]: Whitespace[53,54] value=" "
    prelude[54]: Ident[54,55] value="z"
    prelude[55]: Whitespace[55,56] value=" "
    prelude[56]: Ident[56,57] value="z"
    prelude[57]: Whitespace[57,58] value=" "
    prelude[58]: Ident[58,59] value="z"
    prelude[59]: Whitespace[59,60] value=" "
    prelude[60]: Ident[60,61] value="z"
    prelude[61]: Whitespace[61,62] value=" "
    prelude[62]: Ident[62,63] value="z"
    prelude[63]: Whitespace[63,64] value=" "
    prelude[64]: Ident[64,65] value="z"
    prelude[65]: Whitespace[65,66] value=" "
    prelude[66]: Ident[66,67] value="z"
    prelude[67]: Whitespace[67,68] value=" "
    prelude[68]: Ident[68,69] value="z"
    prelude[69]: Whitespace[69,70] value=" "
    prelude[70]: Ident[70,71] value="z"
    prelude[71]: Whitespace[71,72] value=" "
    prelude[72]: Ident[72,73] value="z"
    prelude[73]: Whitespace[73,74] value=" "
    prelude[74]: Ident[74,75] value="z"
    prelude[75]: Whitespace[75,76] value=" "
    prelude[76]: Ident[76,77] value="z"
    prelude[77]: Whitespace[77,78] value=" "
    prelude[78]: Ident[78,79] value="z"
    prelude[79]: Whitespace[79,80] value=" "
    prelude[80]: Ident[80,81] value="z"
    prelude[81]: Whitespace[81,82] value=" "
    prelude[82]: Ident[82,83] value="z"
    prelude[83]: Whitespace[83,84] value=" "
    prelude[84]: Ident[84,85] value="z"
    prelude[85]: Whitespace[85,86] value=" "
    prelude[86]: Ident[86,87] value="z"
    prelude[87]: Whitespace[87,88] value=" "
    prelude[88]: Ident[88,89] value="z"
    prelude[89]: Whitespace[89,90] value=" "
    prelude[90]: Ident[90,91] value="z"
    prelude[91]: Whitespace[91,92] value=" "
    prelude[92]: Ident[92,93] value="z"
    prelude[93]: Whitespace[93,94] value=" "
    prelude[94]: Ident[94,95] value="z"
    prelude[95]: Whitespace[95,96] value=" "
    prelude[96]: Ident[96,97] value="z"
    prelude[97]: Whitespace[97,98] value=" "
    prelude[98]: Ident[98,99] value="z"
    prelude[99]: Whitespace[99,100] value=" "
    prelude[100]: Ident[100,101] value="z"
    prelude[101]: Whitespace[101,102] value=" "
    prelude[102]: Ident[102,103] value="z"
    prelude[103]: Whitespace[103,104] value=" "
    prelude[104]: Ident[104,105] value="z"
    prelude[105]: Whitespace[105,106] value=" "
    prelude[106]: Ident[106,107] value="z"
    prelude[107]: Whitespace[107,108] value=" "
    prelude[108]: Ident[108,109] value="z"
    prelude[109]: Whitespace[109,110] value=" "
    prelude[110]: Ident[110,111] value="z"
    prelude[111]: Whitespace[111,112] value=" "
    prelude[112]: Ident[112,113] value="z"
    prelude[113]: Whitespace[113,114] value=" "
    prelude[114]: Ident[114,115] value="z"
    prelude[115]: Whitespace[115,116] value=" "
    prelude[116]: Ident[116,117] value="z"
    prelude[117]: Whitespace[117,118] value=" "
    prelude[118]: Ident[118,119] value="z"
    prelude[119]: Whitespace[119,120] value=" "
    prelude[120]: Ident[120,121] value="z"
    prelude[121]: Whitespace[121,122] value=" "
    prelude[122]: Ident[122,123] value="z"
    prelude[123]: Whitespace[123,124] value=" "
    prelude[124]: Ident[124,125] value="z"
    prelude[125]: Whitespace[125,126] value=" "
    prelude[126]: Ident[126,127] value="z"
    prelude[127]: Whitespace[127,128] value=" "
    prelude[128]: Ident[128,129] value="z"
    prelude[129]: Whitespace[129,130] value=" "
    prelude[130]: Ident[130,131] value="z"
    prelude[131]: Whitespace[131,132] value=" "
    prelude[132]: Ident[132,133] value="z"
    prelude[133]: Whitespace[133,134] value=" "
    prelude[134]: Ident[134,135] value="z"
    prelude[135]: Whitespace[135,136] value=" "
    prelude[136]: Ident[136,137] value="z"
    prelude[137]: Whitespace[137,138] value=" "
    prelude[138]: Ident[138,139] value="z"
    prelude[139]: Whitespace[139,140] value=" "
    prelude[140]: Ident[140,141] value="z"
    prelude[141]: Whitespace[141,142] value=" "
    prelude[142]: Ident[142,143] value="z"
    prelude[143]: Whitespace[143,144] value=" "
    prelude[144]: Ident[144,145] value="z"
    prelude[145]: Whitespace[145,146] value=" "
    prelude[146]: Ident[146,147] value="z"
    prelude[147]: Whitespace[147,148] value=" "
    prelude[148]: Ident[148,149] value="z"
    prelude[149]: Whitespace[149,150] value=" "
    prelude[150]: Ident[150,151] value="z"
    prelude[151]: Whitespace[151,152] value=" "
    prelude[152]: Ident[152,153] value="z"
    prelude[153]: Whitespace[153,154] value=" "
    prelude[154]: Ident[154,155] value="z"
    prelude[155]: Whitespace[155,156] value=" "
    prelude[156]: Ident[156,157] value="z"
    prelude[157]: Whitespace[157,158] value=" "
    prelude[158]: Ident[158,159] value="z"
    prelude[159]: Whitespace[159,160] value=" "
    prelude[160]: Ident[160,161] value="z"
    prelude[161]: Whitespace[161,162] value=" "
    prelude[162]: Ident[162,163] value="z"
    prelude[163]: Whitespace[163,164] value=" "
    prelude[164]: Ident[164,165] value="z"
    prelude[165]: Whitespace[165,166] value=" "
    prelude[166]: Ident[166,167] value="z"
    prelude[167]: Whitespace[167,168] value=" "
    prelude[168]: Ident[168,169] value="z"
    prelude[169]: Whitespace[169,170] value=" "
    prelude[170]: Ident[170,171] value="z"
    prelude[171]: Whitespace[171,172] value=" "
    prelude[172]: Ident[172,173] value="z"
    prelude[173]: Whitespace[173,174] value=" "
    prelude[174]: Ident[174,175] value="z"
    prelude[175]: Whitespace[175,176] value=" "
    prelude[176]: Ident[176,177] value="z"
    prelude[177]: Whitespace[177,178] value=" "
    prelude[178]: Ident[178,179] value="z"
    prelude[179]: Whitespace[179,180] value=" "
    prelude[180]: Ident[180,181] value="z"
    prelude[181]: Whitespace[181,182] value=" "
    prelude[182]: Ident[182,183] value="z"
    prelude[183]: Whitespace[183,184] value=" "
    prelude[184]: Ident[184,185] value="z"
    prelude[185]: Whitespace[185,186] value=" "
    prelude[186]: Ident[186,187] value="z"
    prelude[187]: Whitespace[187,188] value=" "
    prelude[188]: Ident[188,189] value="z"
    prelude[189]: Whitespace[189,190] value=" "
    prelude[190]: Ident[190,191] value="z"
    prelude[191]: Whitespace[191,192] value=" "
    prelude[192]: Ident[192,193] value="z"
    prelude[193]: Whitespace[193,194] value=" "
    prelude[194]: Ident[194,195] value="z"
    prelude[195]: Whitespace[195,196] value=" "
    prelude[196]: Ident[196,197] value="z"
    prelude[197]: Whitespace[197,198] value=" "
    prelude[198]: Ident[198,199] value="z"
    prelude[199]: Whitespace[199,200] value=" "
    prelude[200]: Ident[200,201] value="z"
    prelude[201]: Whitespace[201,202] value=" "
```

## prints {"mode":"beautify"}: code

```
z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z
  z {
}

```

## prints {"mode":"copy"}: code

```
z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z {}
```
