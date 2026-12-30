## tokenizes: tokens

```
comment[0,61|2,59|0,2]/* whitespace[61,62] delim[62,63] ident[63,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,74] ident[74,84] colon[84,85] whitespace[85,86] function[86,90|86,89] dimension[90,93|90,91|91,93]integer comma[93,94] whitespace[94,95] dimension[95,98|95,96|96,98]integer right-parenthesis[98,99] semicolon[99,100] whitespace[100,101] ident[101,113] colon[113,114] whitespace[114,115] dimension[115,118|115,116|116,118]integer semicolon[118,119] whitespace[119,120] ident[120,133] colon[133,134] whitespace[134,135] dimension[135,138|135,136|136,138]integer semicolon[138,139] whitespace[139,140] ident[140,151] colon[151,152] whitespace[152,153] dimension[153,156|153,154|154,156]integer whitespace[156,157] right-curly-bracket[157,158] whitespace[158,159] delim[159,160] ident[160,164] whitespace[164,165] left-curly-bracket[165,166] whitespace[166,167] ident[167,178] colon[178,179] whitespace[179,180] dimension[180,184|180,181|181,184]integer semicolon[184,185] whitespace[185,186] ident[186,199] colon[199,200] whitespace[200,201] dimension[201,204|201,202|202,204]integer semicolon[204,205] whitespace[205,206] ident[206,220] colon[220,221] whitespace[221,222] dimension[222,225|222,223|223,225]integer semicolon[225,226] whitespace[226,227] ident[227,239] colon[239,240] whitespace[240,241] dimension[241,244|241,242|242,244]integer whitespace[244,245] right-curly-bracket[245,246] whitespace[246,247] delim[247,248] ident[248,262] whitespace[262,263] left-curly-bracket[263,264] whitespace[264,265] ident[265,270] colon[270,271] whitespace[271,272] function[272,276|272,275] dimension[276,279|276,277|277,279]integer comma[279,280] whitespace[280,281] dimension[281,284|281,282|282,284]integer right-parenthesis[284,285] whitespace[285,286] ident[286,290] whitespace[290,291] right-curly-bracket[291,292] whitespace[292,293] delim[293,294] ident[294,304] whitespace[304,305] left-curly-bracket[305,306] whitespace[306,307] ident[307,312] colon[312,313] whitespace[313,314] number[314,315]integer whitespace[315,316] dimension[316,320|316,317|317,320]integer whitespace[320,321] right-curly-bracket[321,322] whitespace[322,324] comment[324,373|326,371|324,326]/* whitespace[373,374] delim[374,375] ident[375,379] whitespace[379,380] left-curly-bracket[380,381] whitespace[381,382] ident[382,392] colon[392,393] whitespace[393,394] function[394,399|394,398] dimension[399,402|399,400|400,402]integer whitespace[402,403] delim[403,404] whitespace[404,405] dimension[405,408|405,406|406,408]integer right-parenthesis[408,409] semicolon[409,410] whitespace[410,411] ident[411,423] colon[423,424] whitespace[424,425] dimension[425,428|425,426|426,428]integer semicolon[428,429] whitespace[429,430] ident[430,443] colon[443,444] whitespace[444,445] dimension[445,448|445,446|446,448]integer semicolon[448,449] whitespace[449,450] ident[450,461] colon[461,462] whitespace[462,463] dimension[463,466|463,464|464,466]integer whitespace[466,467] right-curly-bracket[467,468] whitespace[468,469] delim[469,470] ident[470,475] whitespace[475,476] left-curly-bracket[476,477] whitespace[477,478] ident[478,489] colon[489,490] whitespace[490,491] dimension[491,495|491,492|492,495]integer semicolon[495,496] whitespace[496,497] ident[497,510] colon[510,511] whitespace[511,512] dimension[512,516|512,513|513,516]integer semicolon[516,517] whitespace[517,518] ident[518,532] colon[532,533] whitespace[533,534] dimension[534,538|534,535|535,538]integer semicolon[538,539] whitespace[539,540] ident[540,552] colon[552,553] whitespace[553,554] dimension[554,558|554,555|555,558]integer whitespace[558,559] right-curly-bracket[559,560] whitespace[560,561] delim[561,562] ident[562,572] whitespace[572,573] left-curly-bracket[573,574] whitespace[574,575] ident[575,580] colon[580,581] whitespace[581,582] function[582,587|582,586] dimension[587,590|587,588|588,590]integer whitespace[590,591] delim[591,592] whitespace[592,593] dimension[593,596|593,594|594,596]integer right-parenthesis[596,597] whitespace[597,598] ident[598,602] whitespace[602,603] right-curly-bracket[603,604] whitespace[604,606] comment[606,653|608,651|606,608]/* whitespace[653,654] delim[654,655] ident[655,668] whitespace[668,669] left-curly-bracket[669,670] whitespace[670,671] ident[671,676] colon[676,677] whitespace[677,678] ident[678,689] whitespace[689,690] ident[690,694] whitespace[694,695] right-curly-bracket[695,696] whitespace[696,697] end=697
```

## parses: tree

```
Stylesheet[61,697]
  rules[0]: QualifiedRule[62,158] block[72,158]
    prelude[0]: Delim[62,63] value="."
    prelude[1]: Ident[63,71] value="function"
    prelude[2]: Whitespace[71,72] value=" "
    declarations[0]: Declaration[74,99] name="margin-top" name[74,84] value[86,99]
      value: Function[86,99] name="min" name[86,89]
        value[0]: Dimension[90,93] name="em" value=1 integer name[91,93] value[90,91]
        value[1]: Comma[93,94] value=","
        value[2]: Whitespace[94,95] value=" "
        value[3]: Dimension[95,98] name="vw" value=1 integer name[96,98] value[95,96]
    declarations[1]: Declaration[101,118] name="margin-right" name[101,113] value[115,118]
      value: Dimension[115,118] name="px" value=1 integer name[116,118] value[115,116]
    declarations[2]: Declaration[120,138] name="margin-bottom" name[120,133] value[135,138]
      value: Dimension[135,138] name="px" value=1 integer name[136,138] value[135,136]
    declarations[3]: Declaration[140,157] name="margin-left" name[140,151] value[153,156]
      value: Dimension[153,156] name="px" value=1 integer name[154,156] value[153,154]
  rules[1]: QualifiedRule[159,246] block[165,246]
    prelude[0]: Delim[159,160] value="."
    prelude[1]: Ident[160,164] value="unit"
    prelude[2]: Whitespace[164,165] value=" "
    declarations[0]: Declaration[167,184] name="padding-top" name[167,178] value[180,184]
      value: Dimension[180,184] name="dvh" value=1 integer name[181,184] value[180,181]
    declarations[1]: Declaration[186,204] name="padding-right" name[186,199] value[201,204]
      value: Dimension[201,204] name="px" value=1 integer name[202,204] value[201,202]
    declarations[2]: Declaration[206,225] name="padding-bottom" name[206,220] value[222,225]
      value: Dimension[222,225] name="px" value=1 integer name[223,225] value[222,223]
    declarations[3]: Declaration[227,245] name="padding-left" name[227,239] value[241,244]
      value: Dimension[241,244] name="px" value=1 integer name[242,244] value[241,242]
  rules[2]: QualifiedRule[247,292] block[263,292]
    prelude[0]: Delim[247,248] value="."
    prelude[1]: Ident[248,262] value="inset-function"
    prelude[2]: Whitespace[262,263] value=" "
    declarations: Declaration[265,291] name="inset" name[265,270] value[272,290]
      value[0]: Function[272,285] name="min" name[272,275]
        value[0]: Dimension[276,279] name="em" value=1 integer name[277,279] value[276,277]
        value[1]: Comma[279,280] value=","
        value[2]: Whitespace[280,281] value=" "
        value[3]: Dimension[281,284] name="vw" value=1 integer name[282,284] value[281,282]
      value[1]: Whitespace[285,286] value=" "
      value[2]: Ident[286,290] value="auto"
  rules[3]: QualifiedRule[293,322] block[305,322]
    prelude[0]: Delim[293,294] value="."
    prelude[1]: Ident[294,304] value="inset-unit"
    prelude[2]: Whitespace[304,305] value=" "
    declarations: Declaration[307,321] name="inset" name[307,312] value[314,320]
      value[0]: Number[314,315] value=0 integer value[314,315]
      value[1]: Whitespace[315,316] value=" "
      value[2]: Dimension[316,320] name="cqw" value=1 integer name[317,320] value[316,317]
  rules[4]: QualifiedRule[374,468] block[380,468]
    prelude[0]: Delim[374,375] value="."
    prelude[1]: Ident[375,379] value="read"
    prelude[2]: Whitespace[379,380] value=" "
    declarations[0]: Declaration[382,409] name="margin-top" name[382,392] value[394,409]
      value: Function[394,409] name="calc" name[394,398]
        value[0]: Dimension[399,402] name="em" value=1 integer name[400,402] value[399,400]
        value[1]: Whitespace[402,403] value=" "
        value[2]: Delim[403,404] value="+"
        value[3]: Whitespace[404,405] value=" "
        value[4]: Dimension[405,408] name="vw" value=1 integer name[406,408] value[405,406]
    declarations[1]: Declaration[411,428] name="margin-right" name[411,423] value[425,428]
      value: Dimension[425,428] name="px" value=1 integer name[426,428] value[425,426]
    declarations[2]: Declaration[430,448] name="margin-bottom" name[430,443] value[445,448]
      value: Dimension[445,448] name="px" value=1 integer name[446,448] value[445,446]
    declarations[3]: Declaration[450,467] name="margin-left" name[450,461] value[463,466]
      value: Dimension[463,466] name="px" value=1 integer name[464,466] value[463,464]
  rules[5]: QualifiedRule[469,560] block[476,560]
    prelude[0]: Delim[469,470] value="."
    prelude[1]: Ident[470,475] value="alike"
    prelude[2]: Whitespace[475,476] value=" "
    declarations[0]: Declaration[478,495] name="padding-top" name[478,489] value[491,495]
      value: Dimension[491,495] name="dvh" value=1 integer name[492,495] value[491,492]
    declarations[1]: Declaration[497,516] name="padding-right" name[497,510] value[512,516]
      value: Dimension[512,516] name="dvh" value=2 integer name[513,516] value[512,513]
    declarations[2]: Declaration[518,538] name="padding-bottom" name[518,532] value[534,538]
      value: Dimension[534,538] name="dvh" value=3 integer name[535,538] value[534,535]
    declarations[3]: Declaration[540,559] name="padding-left" name[540,552] value[554,558]
      value: Dimension[554,558] name="dvh" value=4 integer name[555,558] value[554,555]
  rules[6]: QualifiedRule[561,604] block[573,604]
    prelude[0]: Delim[561,562] value="."
    prelude[1]: Ident[562,572] value="inset-read"
    prelude[2]: Whitespace[572,573] value=" "
    declarations: Declaration[575,603] name="inset" name[575,580] value[582,602]
      value[0]: Function[582,597] name="calc" name[582,586]
        value[0]: Dimension[587,590] name="em" value=1 integer name[588,590] value[587,588]
        value[1]: Whitespace[590,591] value=" "
        value[2]: Delim[591,592] value="+"
        value[3]: Whitespace[592,593] value=" "
        value[4]: Dimension[593,596] name="vw" value=1 integer name[594,596] value[593,594]
      value[1]: Whitespace[597,598] value=" "
      value[2]: Ident[598,602] value="auto"
  rules[7]: QualifiedRule[654,696] block[669,696]
    prelude[0]: Delim[654,655] value="."
    prelude[1]: Ident[655,668] value="inset-escaped"
    prelude[2]: Whitespace[668,669] value=" "
    declarations: Declaration[671,695] name="inset" name[671,676] value[678,694]
      value[0]: Ident[678,689] value="calc(1em)"
      value[1]: Whitespace[689,690] value=" "
      value[2]: Ident[690,694] value="auto"
```

## prints {"mode":"beautify"}: code

```
/* A target drops one side alone, and the shorthand whole. */
.function {
  margin-top: min(1em, 1vw);
  margin-right: 1px;
  margin-bottom: 1px;
  margin-left: 1px;
}
.unit {
  padding-top: 1dvh;
  padding-right: 1px;
  padding-bottom: 1px;
  padding-left: 1px;
}
.inset-function {
  inset: min(1em, 1vw) auto;
}
.inset-unit {
  inset: 0 1cqw;
}

/* It reads every one, or none for one reason. */
.read {
  margin-top: calc(1em + 1vw);
  margin-right: 1px;
  margin-bottom: 1px;
  margin-left: 1px;
}
.alike {
  padding-top: 1dvh;
  padding-right: 2dvh;
  padding-bottom: 3dvh;
  padding-left: 4dvh;
}
.inset-read {
  inset: calc(1em + 1vw) auto;
}

/* An escaped parenthesis is part of a name. */
.inset-escaped {
  inset: calc\(1em\) auto;
}

```

## prints {"mode":"minify"}: code

```
.function{margin:min(1em,1vw)1px 1px}.unit{padding:1dvh 1px 1px}.inset-function{inset:min(1em,1vw)auto}.inset-unit{inset:0 1cqw}.read{margin:calc(1em + 1vw)1px 1px}.alike{padding:1dvh 2dvh 3dvh 4dvh}.inset-read{inset:calc(1em + 1vw)auto}.inset-escaped{inset:calc\(1em\) auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 70"]}}: code

```
.function{margin-top:min(1em,1vw);margin-right:1px;margin-bottom:1px;margin-left:1px}.unit{padding-top:1dvh;padding-right:1px;padding-bottom:1px;padding-left:1px}.inset-function{inset:min(1em,1vw)auto}.inset-unit{inset:0 1cqw}.read{margin:calc(1em + 1vw)1px 1px}.alike{padding:1dvh 2dvh 3dvh 4dvh}.inset-read{top:calc(1em + 1vw);right:auto;bottom:calc(1em + 1vw);left:auto}.inset-escaped{inset:calc\(1em\) auto}
```

## prints {"mode":"copy"}: code

```
/* A target drops one side alone, and the shorthand whole. */
.function { margin-top: min(1em, 1vw); margin-right: 1px; margin-bottom: 1px; margin-left: 1px }
.unit { padding-top: 1dvh; padding-right: 1px; padding-bottom: 1px; padding-left: 1px }
.inset-function { inset: min(1em, 1vw) auto }
.inset-unit { inset: 0 1cqw }

/* It reads every one, or none for one reason. */
.read { margin-top: calc(1em + 1vw); margin-right: 1px; margin-bottom: 1px; margin-left: 1px }
.alike { padding-top: 1dvh; padding-right: 2dvh; padding-bottom: 3dvh; padding-left: 4dvh }
.inset-read { inset: calc(1em + 1vw) auto }

/* An escaped parenthesis is part of a name. */
.inset-escaped { inset: calc\(1em\) auto }

```
