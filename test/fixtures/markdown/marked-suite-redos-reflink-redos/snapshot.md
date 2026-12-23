## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,161] enter:chunk-text[8,160] enter:data[8,9] exit:data[8,9] enter:character-escape[9,11] exit:character-escape[9,11] enter:character-escape[11,13] exit:character-escape[11,13] enter:data[13,14] exit:data[13,14] enter:character-escape[14,16] exit:character-escape[14,16] enter:character-escape[16,18] exit:character-escape[16,18] enter:data[18,19] exit:data[18,19] enter:character-escape[19,21] exit:character-escape[19,21] enter:character-escape[21,23] exit:character-escape[21,23] enter:data[23,24] exit:data[23,24] enter:character-escape[24,26] exit:character-escape[24,26] enter:character-escape[26,28] exit:character-escape[26,28] enter:data[28,29] exit:data[28,29] enter:character-escape[29,31] exit:character-escape[29,31] enter:character-escape[31,33] exit:character-escape[31,33] enter:data[33,34] exit:data[33,34] enter:character-escape[34,36] exit:character-escape[34,36] enter:character-escape[36,38] exit:character-escape[36,38] enter:data[38,39] exit:data[38,39] enter:character-escape[39,41] exit:character-escape[39,41] enter:character-escape[41,43] exit:character-escape[41,43] enter:data[43,44] exit:data[43,44] enter:character-escape[44,46] exit:character-escape[44,46] enter:character-escape[46,48] exit:character-escape[46,48] enter:data[48,49] exit:data[48,49] enter:character-escape[49,51] exit:character-escape[49,51] enter:character-escape[51,53] exit:character-escape[51,53] enter:data[53,54] exit:data[53,54] enter:character-escape[54,56] exit:character-escape[54,56] enter:character-escape[56,58] exit:character-escape[56,58] enter:data[58,59] exit:data[58,59] enter:character-escape[59,61] exit:character-escape[59,61] enter:character-escape[61,63] exit:character-escape[61,63] enter:data[63,64] exit:data[63,64] enter:character-escape[64,66] exit:character-escape[64,66] enter:character-escape[66,68] exit:character-escape[66,68] enter:data[68,69] exit:data[68,69] enter:character-escape[69,71] exit:character-escape[69,71] enter:character-escape[71,73] exit:character-escape[71,73] enter:data[73,74] exit:data[73,74] enter:character-escape[74,76] exit:character-escape[74,76] enter:character-escape[76,78] exit:character-escape[76,78] enter:data[78,79] exit:data[78,79] enter:character-escape[79,81] exit:character-escape[79,81] enter:character-escape[81,83] exit:character-escape[81,83] enter:data[83,84] exit:data[83,84] enter:character-escape[84,86] exit:character-escape[84,86] enter:character-escape[86,88] exit:character-escape[86,88] enter:data[88,89] exit:data[88,89] enter:character-escape[89,91] exit:character-escape[89,91] enter:character-escape[91,93] exit:character-escape[91,93] enter:data[93,94] exit:data[93,94] enter:character-escape[94,96] exit:character-escape[94,96] enter:character-escape[96,98] exit:character-escape[96,98] enter:data[98,99] exit:data[98,99] enter:character-escape[99,101] exit:character-escape[99,101] enter:character-escape[101,103] exit:character-escape[101,103] enter:data[103,104] exit:data[103,104] enter:character-escape[104,106] exit:character-escape[104,106] enter:character-escape[106,108] exit:character-escape[106,108] enter:data[108,109] exit:data[108,109] enter:character-escape[109,111] exit:character-escape[109,111] enter:character-escape[111,113] exit:character-escape[111,113] enter:data[113,114] exit:data[113,114] enter:character-escape[114,116] exit:character-escape[114,116] enter:character-escape[116,118] exit:character-escape[116,118] enter:data[118,119] exit:data[118,119] enter:character-escape[119,121] exit:character-escape[119,121] enter:character-escape[121,123] exit:character-escape[121,123] enter:data[123,124] exit:data[123,124] enter:character-escape[124,126] exit:character-escape[124,126] enter:character-escape[126,128] exit:character-escape[126,128] enter:data[128,129] exit:data[128,129] enter:character-escape[129,131] exit:character-escape[129,131] enter:character-escape[131,133] exit:character-escape[131,133] enter:data[133,134] exit:data[133,134] enter:character-escape[134,136] exit:character-escape[134,136] enter:character-escape[136,138] exit:character-escape[136,138] enter:data[138,139] exit:data[138,139] enter:character-escape[139,141] exit:character-escape[139,141] enter:character-escape[141,143] exit:character-escape[141,143] enter:data[143,144] exit:data[143,144] enter:character-escape[144,146] exit:character-escape[144,146] enter:character-escape[146,148] exit:character-escape[146,148] enter:data[148,149] exit:data[148,149] enter:character-escape[149,151] exit:character-escape[149,151] enter:character-escape[151,153] exit:character-escape[151,153] enter:data[153,154] exit:data[153,154] enter:character-escape[154,156] exit:character-escape[154,156] enter:character-escape[156,158] exit:character-escape[156,158] enter:data[158,159] exit:data[158,159] enter:data[159,160] exit:data[159,160] exit:chunk-text[8,160] exit:paragraph[8,161] end=161
```

## parses: tree

```
Root[0,161]
  children[0]: Definition[0,7] name="x" value="x" url[5,6]
  children[1]: Paragraph[8,161]
    children[0]: Text[8,9] value="["
    children[1]: Text[9,11] value="["
    children[2]: Text[11,13] value="]"
    children[3]: Text[13,14] value="("
    children[4]: Text[14,16] value="["
    children[5]: Text[16,18] value="]"
    children[6]: Text[18,19] value="("
    children[7]: Text[19,21] value="["
    children[8]: Text[21,23] value="]"
    children[9]: Text[23,24] value="("
    children[10]: Text[24,26] value="["
    children[11]: Text[26,28] value="]"
    children[12]: Text[28,29] value="("
    children[13]: Text[29,31] value="["
    children[14]: Text[31,33] value="]"
    children[15]: Text[33,34] value="("
    children[16]: Text[34,36] value="["
    children[17]: Text[36,38] value="]"
    children[18]: Text[38,39] value="("
    children[19]: Text[39,41] value="["
    children[20]: Text[41,43] value="]"
    children[21]: Text[43,44] value="("
    children[22]: Text[44,46] value="["
    children[23]: Text[46,48] value="]"
    children[24]: Text[48,49] value="("
    children[25]: Text[49,51] value="["
    children[26]: Text[51,53] value="]"
    children[27]: Text[53,54] value="("
    children[28]: Text[54,56] value="["
    children[29]: Text[56,58] value="]"
    children[30]: Text[58,59] value="("
    children[31]: Text[59,61] value="["
    children[32]: Text[61,63] value="]"
    children[33]: Text[63,64] value="("
    children[34]: Text[64,66] value="["
    children[35]: Text[66,68] value="]"
    children[36]: Text[68,69] value="("
    children[37]: Text[69,71] value="["
    children[38]: Text[71,73] value="]"
    children[39]: Text[73,74] value="("
    children[40]: Text[74,76] value="["
    children[41]: Text[76,78] value="]"
    children[42]: Text[78,79] value="("
    children[43]: Text[79,81] value="["
    children[44]: Text[81,83] value="]"
    children[45]: Text[83,84] value="("
    children[46]: Text[84,86] value="["
    children[47]: Text[86,88] value="]"
    children[48]: Text[88,89] value="("
    children[49]: Text[89,91] value="["
    children[50]: Text[91,93] value="]"
    children[51]: Text[93,94] value="("
    children[52]: Text[94,96] value="["
    children[53]: Text[96,98] value="]"
    children[54]: Text[98,99] value="("
    children[55]: Text[99,101] value="["
    children[56]: Text[101,103] value="]"
    children[57]: Text[103,104] value="("
    children[58]: Text[104,106] value="["
    children[59]: Text[106,108] value="]"
    children[60]: Text[108,109] value="("
    children[61]: Text[109,111] value="["
    children[62]: Text[111,113] value="]"
    children[63]: Text[113,114] value="("
    children[64]: Text[114,116] value="["
    children[65]: Text[116,118] value="]"
    children[66]: Text[118,119] value="("
    children[67]: Text[119,121] value="["
    children[68]: Text[121,123] value="]"
    children[69]: Text[123,124] value="("
    children[70]: Text[124,126] value="["
    children[71]: Text[126,128] value="]"
    children[72]: Text[128,129] value="("
    children[73]: Text[129,131] value="["
    children[74]: Text[131,133] value="]"
    children[75]: Text[133,134] value="("
    children[76]: Text[134,136] value="["
    children[77]: Text[136,138] value="]"
    children[78]: Text[138,139] value="("
    children[79]: Text[139,141] value="["
    children[80]: Text[141,143] value="]"
    children[81]: Text[143,144] value="("
    children[82]: Text[144,146] value="["
    children[83]: Text[146,148] value="]"
    children[84]: Text[148,149] value="("
    children[85]: Text[149,151] value="["
    children[86]: Text[151,153] value="]"
    children[87]: Text[153,154] value="("
    children[88]: Text[154,156] value="["
    children[89]: Text[156,158] value="]"
    children[90]: Text[158,160] value="(["
```

## prints {"mode":"beautify"}: code

```
[x]: x

[\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\]([
```

## prints {"mode":"copy"}: code

```
[x]: x

[\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\](\[\]([

```
