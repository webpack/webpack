## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,26] enter:chunk-text[13,25] enter:data[13,22] exit:data[13,22] enter:character-escape[22,24] exit:character-escape[22,24] enter:data[24,25] exit:data[24,25] exit:chunk-text[13,25] exit:paragraph[13,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,42] enter:chunk-text[27,41] enter:data[27,37] exit:data[27,37] enter:character-escape[37,39] exit:character-escape[37,39] enter:data[39,41] exit:data[39,41] exit:chunk-text[27,41] exit:paragraph[27,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,59] enter:chunk-text[43,58] enter:data[43,52] exit:data[43,52] enter:character-escape[52,54] exit:character-escape[52,54] enter:character-escape[54,56] exit:character-escape[54,56] enter:data[56,58] exit:data[56,58] exit:chunk-text[43,58] exit:paragraph[43,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,77] enter:chunk-text[60,76] enter:data[60,69] exit:data[60,69] enter:character-escape[69,71] exit:character-escape[69,71] enter:character-escape[71,73] exit:character-escape[71,73] enter:character-escape[73,75] exit:character-escape[73,75] enter:data[75,76] exit:data[75,76] exit:chunk-text[60,76] exit:paragraph[60,77] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:paragraph[78,95] enter:chunk-text[78,94] enter:data[78,94] exit:data[78,94] exit:chunk-text[78,94] exit:paragraph[78,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:paragraph[96,122] enter:chunk-text[96,121] enter:data[96,110] exit:data[96,110] enter:character-escape[110,112] exit:character-escape[110,112] enter:character-escape[112,114] exit:character-escape[112,114] enter:data[114,116] exit:data[114,116] enter:character-escape[116,118] exit:character-escape[116,118] enter:character-escape[118,120] exit:character-escape[118,120] enter:data[120,121] exit:data[120,121] exit:chunk-text[96,121] exit:paragraph[96,122] enter:line-ending-blank[122,123] exit:line-ending-blank[122,123] enter:paragraph[123,141] enter:chunk-text[123,140] enter:data[123,140] exit:data[123,140] exit:chunk-text[123,140] exit:paragraph[123,141] enter:line-ending-blank[141,142] exit:line-ending-blank[141,142] enter:paragraph[142,162] enter:chunk-text[142,161] enter:data[142,151] exit:data[142,151] enter:character-escape[151,153] exit:character-escape[151,153] enter:character-escape[153,155] exit:character-escape[153,155] enter:data[155,157] exit:data[155,157] enter:character-escape[157,159] exit:character-escape[157,159] enter:character-escape[159,161] exit:character-escape[159,161] exit:chunk-text[142,161] exit:paragraph[142,162] enter:line-ending-blank[162,163] exit:line-ending-blank[162,163] enter:paragraph[163,175] enter:chunk-text[163,174] enter:data[163,174] exit:data[163,174] exit:chunk-text[163,174] exit:paragraph[163,175] enter:line-ending-blank[175,176] exit:line-ending-blank[175,176] enter:paragraph[176,190] enter:chunk-text[176,189] enter:data[176,187] exit:data[176,187] enter:character-escape[187,189] exit:character-escape[187,189] exit:chunk-text[176,189] exit:paragraph[176,190] enter:line-ending-blank[190,191] exit:line-ending-blank[190,191] enter:paragraph[191,205] enter:chunk-text[191,204] enter:data[191,202] exit:data[191,202] enter:character-escape[202,204] exit:character-escape[202,204] exit:chunk-text[191,204] exit:paragraph[191,205] enter:line-ending-blank[205,206] exit:line-ending-blank[205,206] enter:paragraph[206,226] enter:chunk-text[206,225] enter:data[206,222] exit:data[206,222] enter:character-escape[222,224] exit:character-escape[222,224] enter:data[224,225] exit:data[224,225] exit:chunk-text[206,225] exit:paragraph[206,226] enter:line-ending-blank[226,227] exit:line-ending-blank[226,227] enter:paragraph[227,247] enter:chunk-text[227,246] enter:data[227,243] exit:data[227,243] enter:character-escape[243,245] exit:character-escape[243,245] enter:data[245,246] exit:data[245,246] exit:chunk-text[227,246] exit:paragraph[227,247] end=247
```

## parses: tree

```
Root[0,247]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,3] value="|1|"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[4,7] value="|-|"
    children[3]: Text[7,8] value="\n"
    children[4]: Text[8,11] value="|1|"
  children[1]: Paragraph[13,26]
    children[0]: Text[13,16] value="|1|"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[17,20] value="|-|"
    children[3]: Text[20,21] value="\n"
    children[4]: Text[21,22] value="|"
    children[5]: Text[22,24] value="|"
    children[6]: Text[24,25] value="|"
  children[2]: Paragraph[27,42]
    children[0]: Text[27,30] value="|1|"
    children[1]: Text[30,31] value="\n"
    children[2]: Text[31,34] value="|-|"
    children[3]: Text[34,35] value="\n"
    children[4]: Text[35,37] value="|1"
    children[5]: Text[37,39] value="\\"
    children[6]: Text[39,41] value="1|"
  children[3]: Paragraph[43,59]
    children[0]: Text[43,46] value="|1|"
    children[1]: Text[46,47] value="\n"
    children[2]: Text[47,50] value="|-|"
    children[3]: Text[50,51] value="\n"
    children[4]: Text[51,52] value="|"
    children[5]: Text[52,54] value="\\"
    children[6]: Text[54,56] value="\\"
    children[7]: Text[56,58] value="||"
  children[4]: Paragraph[60,77]
    children[0]: Text[60,63] value="|1|"
    children[1]: Text[63,64] value="\n"
    children[2]: Text[64,67] value="|-|"
    children[3]: Text[67,68] value="\n"
    children[4]: Text[68,69] value="|"
    children[5]: Text[69,71] value="\\"
    children[6]: Text[71,73] value="\\"
    children[7]: Text[73,75] value="|"
    children[8]: Text[75,76] value="|"
  children[5]: Paragraph[78,95]
    children[0]: Text[78,83] value="|1|2|"
    children[1]: Text[83,84] value="\n"
    children[2]: Text[84,89] value="|-|-|"
    children[3]: Text[89,90] value="\n"
    children[4]: Text[90,94] value="||2|"
  children[6]: Paragraph[96,122]
    children[0]: Text[96,101] value="|1|2|"
    children[1]: Text[101,102] value="\n"
    children[2]: Text[102,107] value="|-|-|"
    children[3]: Text[107,108] value="\n"
    children[4]: Text[108,110] value="|1"
    children[5]: Text[110,112] value="|"
    children[6]: Text[112,114] value="\\"
    children[7]: Text[114,116] value="|2"
    children[8]: Text[116,118] value="|"
    children[9]: Text[118,120] value="\\"
    children[10]: Text[120,121] value="|"
  children[7]: Paragraph[123,141]
    children[0]: Text[123,128] value="|1|2|"
    children[1]: Text[128,129] value="\n"
    children[2]: Text[129,134] value="|-|-|"
    children[3]: Text[134,135] value="\n"
    children[4]: Text[135,140] value="| |2|"
  children[8]: Paragraph[142,162]
    children[0]: Text[142,145] value="1|2"
    children[1]: Text[145,146] value="\n"
    children[2]: Text[146,149] value="-|-"
    children[3]: Text[149,150] value="\n"
    children[4]: Text[150,151] value="1"
    children[5]: Text[151,153] value="|"
    children[6]: Text[153,155] value="\\"
    children[7]: Text[155,157] value="|2"
    children[8]: Text[157,159] value="|"
    children[9]: Text[159,161] value="\\"
  children[9]: Paragraph[163,175]
    children[0]: Text[163,166] value="1|2"
    children[1]: Text[166,167] value="\n"
    children[2]: Text[167,170] value="-|-"
    children[3]: Text[170,171] value="\n"
    children[4]: Text[172,174] value="|2"
  children[10]: Paragraph[176,190]
    children[0]: Text[176,179] value="1|2"
    children[1]: Text[179,180] value="\n"
    children[2]: Text[180,183] value="-|-"
    children[3]: Text[183,184] value="\n"
    children[4]: Text[184,187] value="1|2"
    children[5]: Text[187,189] value="|"
  children[11]: Paragraph[191,205]
    children[0]: Text[191,194] value="1|2"
    children[1]: Text[194,195] value="\n"
    children[2]: Text[195,198] value="-|-"
    children[3]: Text[198,199] value="\n"
    children[4]: Text[199,202] value="1|2"
    children[5]: Text[202,204] value="|"
  children[12]: Paragraph[206,226]
    children[0]: Text[206,211] value="|1|2|"
    children[1]: Text[211,212] value="\n"
    children[2]: Text[212,217] value="|-|-|"
    children[3]: Text[217,218] value="\n"
    children[4]: Text[218,222] value="|1|2"
    children[5]: Text[222,224] value="|"
    children[6]: Text[224,225] value="|"
  children[13]: Paragraph[227,247]
    children[0]: Text[227,232] value="|1|2|"
    children[1]: Text[232,233] value="\n"
    children[2]: Text[233,238] value="|-|-|"
    children[3]: Text[238,239] value="\n"
    children[4]: Text[239,243] value="|1|2"
    children[5]: Text[243,245] value="|"
    children[6]: Text[245,246] value="|"
```

## prints {"mode":"beautify"}: code

```
|1|
|-|
|1|

|1|
|-|
|\||

|1|
|-|
|1\\1|

|1|
|-|
|\\\\||

|1|
|-|
|\\\\\||

|1|2|
|-|-|
||2|

|1|2|
|-|-|
|1\|\\|2\|\\|

|1|2|
|-|-|
| |2|

1|2
-|-
1\|\\|2\|\\

1|2
-|-
|2

1|2
-|-
1|2\|

1|2
-|-
1|2\|

|1|2|
|-|-|
|1|2\||

|1|2|
|-|-|
|1|2\||
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| 1 |
| --- |
| 1 |

| 1 |
| --- |
| \| |

| 1 |
| --- |
| 1\\1 |

| 1 |
| --- |
| \\\\ |

| 1 |
| --- |
| \\\\\| |

| 1 | 2 |
| --- | --- |
|  | 2 |

| 1 | 2 |
| --- | --- |
| 1\|\\ | 2\|\\ |

| 1 | 2 |
| --- | --- |
|  | 2 |

| 1 | 2 |
| --- | --- |
| 1\|\\ | 2\|\\ |

| 1 | 2 |
| --- | --- |
| 2 |  |

| 1 | 2 |
| --- | --- |
| 1 | 2\| |

| 1 | 2 |
| --- | --- |
| 1 | 2\| |

| 1 | 2 |
| --- | --- |
| 1 | 2\| |

| 1 | 2 |
| --- | --- |
| 1 | 2\| |
```

## prints {"mode":"copy"}: code

```
|1|
|-|
|1|

|1|
|-|
|\||

|1|
|-|
|1\\1|

|1|
|-|
|\\\\||

|1|
|-|
|\\\\\||

|1|2|
|-|-|
||2|

|1|2|
|-|-|
|1\|\\|2\|\\|

|1|2|
|-|-|
| |2|

1|2
-|-
1\|\\|2\|\\

1|2
-|-
 |2

1|2
-|-
1|2\|

1|2
-|-
1|2\|

|1|2|
|-|-|
|1|2\||

|1|2|
|-|-|
|1|2\||

```
