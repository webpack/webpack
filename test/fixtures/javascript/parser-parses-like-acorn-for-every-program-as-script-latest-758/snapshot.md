## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,24] name[25,27] ;[27,28] name[29,32] name[33,35] ;[35,36] name[37,40] name[41,43] ;[43,44] name[45,48] name[49,51] ;[51,52] name[53,56] name[57,59] ;[59,60] name[61,64] name[65,67] ;[67,68] name[69,72] name[73,75] ;[75,76] name[77,80] name[81,83] ;[83,84] name[85,88] name[89,91] ;[91,92] name[93,96] name[97,99] ;[99,100] name[101,104] name[105,108] ;[108,109] name[110,113] name[114,117] ;[117,118] name[119,122] name[123,126] ;[126,127] name[128,131] name[132,135] ;[135,136] name[137,140] name[141,144] ;[144,145] name[146,149] name[150,153] ;[153,154] name[155,158] name[159,162] ;[162,163] name[164,167] name[168,171] ;[171,172] name[173,176] name[177,180] ;[180,181] name[182,185] name[186,189] ;[189,190] name[191,194] name[195,198] ;[198,199] name[200,203] name[204,207] ;[207,208] name[209,212] name[213,216] ;[216,217] name[218,221] name[222,225] ;[225,226] name[227,230] name[231,234] ;[234,235] name[236,239] name[240,243] ;[243,244] name[245,248] name[249,252] ;[252,253] name[254,257] name[258,261] ;[261,262] name[263,266] name[267,270] ;[270,271] name[272,275] name[276,279] ;[279,280] name[281,284] name[285,288] ;[288,289] name[290,293] name[294,297] ;[297,298] name[299,302] name[303,306] ;[306,307] name[308,311] name[312,315] ;[315,316] name[317,320] name[321,324] ;[324,325] name[326,329] name[330,333] ;[333,334] name[335,338] name[339,342] ;[342,343] name[344,347] name[348,351] ;[351,352] name[353,356] name[357,360] ;[360,361] name[362,365] name[366,369] ;[369,370] case[371,375] num[376,377] :[377,378] }[379,380] end=380
```

## parses: tree

```
Program[0,380] sourceType="module"
  body: SwitchStatement[0,380]
    discriminant: Identifier[8,9] name="x"
    cases[0]: SwitchCase[13,370]
      test: Literal[18,19] value=0 raw="0"
      consequent[0]: VariableDeclaration[21,28] kind="let"
        declarations: VariableDeclarator[25,27]
          id: Identifier[25,27] name="v0"
      consequent[1]: VariableDeclaration[29,36] kind="let"
        declarations: VariableDeclarator[33,35]
          id: Identifier[33,35] name="v1"
      consequent[2]: VariableDeclaration[37,44] kind="let"
        declarations: VariableDeclarator[41,43]
          id: Identifier[41,43] name="v2"
      consequent[3]: VariableDeclaration[45,52] kind="let"
        declarations: VariableDeclarator[49,51]
          id: Identifier[49,51] name="v3"
      consequent[4]: VariableDeclaration[53,60] kind="let"
        declarations: VariableDeclarator[57,59]
          id: Identifier[57,59] name="v4"
      consequent[5]: VariableDeclaration[61,68] kind="let"
        declarations: VariableDeclarator[65,67]
          id: Identifier[65,67] name="v5"
      consequent[6]: VariableDeclaration[69,76] kind="let"
        declarations: VariableDeclarator[73,75]
          id: Identifier[73,75] name="v6"
      consequent[7]: VariableDeclaration[77,84] kind="let"
        declarations: VariableDeclarator[81,83]
          id: Identifier[81,83] name="v7"
      consequent[8]: VariableDeclaration[85,92] kind="let"
        declarations: VariableDeclarator[89,91]
          id: Identifier[89,91] name="v8"
      consequent[9]: VariableDeclaration[93,100] kind="let"
        declarations: VariableDeclarator[97,99]
          id: Identifier[97,99] name="v9"
      consequent[10]: VariableDeclaration[101,109] kind="let"
        declarations: VariableDeclarator[105,108]
          id: Identifier[105,108] name="v10"
      consequent[11]: VariableDeclaration[110,118] kind="let"
        declarations: VariableDeclarator[114,117]
          id: Identifier[114,117] name="v11"
      consequent[12]: VariableDeclaration[119,127] kind="let"
        declarations: VariableDeclarator[123,126]
          id: Identifier[123,126] name="v12"
      consequent[13]: VariableDeclaration[128,136] kind="let"
        declarations: VariableDeclarator[132,135]
          id: Identifier[132,135] name="v13"
      consequent[14]: VariableDeclaration[137,145] kind="let"
        declarations: VariableDeclarator[141,144]
          id: Identifier[141,144] name="v14"
      consequent[15]: VariableDeclaration[146,154] kind="let"
        declarations: VariableDeclarator[150,153]
          id: Identifier[150,153] name="v15"
      consequent[16]: VariableDeclaration[155,163] kind="let"
        declarations: VariableDeclarator[159,162]
          id: Identifier[159,162] name="v16"
      consequent[17]: VariableDeclaration[164,172] kind="let"
        declarations: VariableDeclarator[168,171]
          id: Identifier[168,171] name="v17"
      consequent[18]: VariableDeclaration[173,181] kind="let"
        declarations: VariableDeclarator[177,180]
          id: Identifier[177,180] name="v18"
      consequent[19]: VariableDeclaration[182,190] kind="let"
        declarations: VariableDeclarator[186,189]
          id: Identifier[186,189] name="v19"
      consequent[20]: VariableDeclaration[191,199] kind="let"
        declarations: VariableDeclarator[195,198]
          id: Identifier[195,198] name="v20"
      consequent[21]: VariableDeclaration[200,208] kind="let"
        declarations: VariableDeclarator[204,207]
          id: Identifier[204,207] name="v21"
      consequent[22]: VariableDeclaration[209,217] kind="let"
        declarations: VariableDeclarator[213,216]
          id: Identifier[213,216] name="v22"
      consequent[23]: VariableDeclaration[218,226] kind="let"
        declarations: VariableDeclarator[222,225]
          id: Identifier[222,225] name="v23"
      consequent[24]: VariableDeclaration[227,235] kind="let"
        declarations: VariableDeclarator[231,234]
          id: Identifier[231,234] name="v24"
      consequent[25]: VariableDeclaration[236,244] kind="let"
        declarations: VariableDeclarator[240,243]
          id: Identifier[240,243] name="v25"
      consequent[26]: VariableDeclaration[245,253] kind="let"
        declarations: VariableDeclarator[249,252]
          id: Identifier[249,252] name="v26"
      consequent[27]: VariableDeclaration[254,262] kind="let"
        declarations: VariableDeclarator[258,261]
          id: Identifier[258,261] name="v27"
      consequent[28]: VariableDeclaration[263,271] kind="let"
        declarations: VariableDeclarator[267,270]
          id: Identifier[267,270] name="v28"
      consequent[29]: VariableDeclaration[272,280] kind="let"
        declarations: VariableDeclarator[276,279]
          id: Identifier[276,279] name="v29"
      consequent[30]: VariableDeclaration[281,289] kind="let"
        declarations: VariableDeclarator[285,288]
          id: Identifier[285,288] name="v30"
      consequent[31]: VariableDeclaration[290,298] kind="let"
        declarations: VariableDeclarator[294,297]
          id: Identifier[294,297] name="v31"
      consequent[32]: VariableDeclaration[299,307] kind="let"
        declarations: VariableDeclarator[303,306]
          id: Identifier[303,306] name="v32"
      consequent[33]: VariableDeclaration[308,316] kind="let"
        declarations: VariableDeclarator[312,315]
          id: Identifier[312,315] name="v33"
      consequent[34]: VariableDeclaration[317,325] kind="let"
        declarations: VariableDeclarator[321,324]
          id: Identifier[321,324] name="v34"
      consequent[35]: VariableDeclaration[326,334] kind="let"
        declarations: VariableDeclarator[330,333]
          id: Identifier[330,333] name="v35"
      consequent[36]: VariableDeclaration[335,343] kind="let"
        declarations: VariableDeclarator[339,342]
          id: Identifier[339,342] name="v36"
      consequent[37]: VariableDeclaration[344,352] kind="let"
        declarations: VariableDeclarator[348,351]
          id: Identifier[348,351] name="v37"
      consequent[38]: VariableDeclaration[353,361] kind="let"
        declarations: VariableDeclarator[357,360]
          id: Identifier[357,360] name="v38"
      consequent[39]: VariableDeclaration[362,370] kind="let"
        declarations: VariableDeclarator[366,369]
          id: Identifier[366,369] name="v39"
    cases[1]: SwitchCase[371,378]
      test: Literal[376,377] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 0:
    let v0;
    let v1;
    let v2;
    let v3;
    let v4;
    let v5;
    let v6;
    let v7;
    let v8;
    let v9;
    let v10;
    let v11;
    let v12;
    let v13;
    let v14;
    let v15;
    let v16;
    let v17;
    let v18;
    let v19;
    let v20;
    let v21;
    let v22;
    let v23;
    let v24;
    let v25;
    let v26;
    let v27;
    let v28;
    let v29;
    let v30;
    let v31;
    let v32;
    let v33;
    let v34;
    let v35;
    let v36;
    let v37;
    let v38;
    let v39;
  case 1:
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 0:let v0;let v1;let v2;let v3;let v4;let v5;let v6;let v7;let v8;let v9;let v10;let v11;let v12;let v13;let v14;let v15;let v16;let v17;let v18;let v19;let v20;let v21;let v22;let v23;let v24;let v25;let v26;let v27;let v28;let v29;let v30;let v31;let v32;let v33;let v34;let v35;let v36;let v37;let v38;let v39;case 1:}
```

## prints {"mode":"copy"}: code

```
switch (x) { case 0: let v0; let v1; let v2; let v3; let v4; let v5; let v6; let v7; let v8; let v9; let v10; let v11; let v12; let v13; let v14; let v15; let v16; let v17; let v18; let v19; let v20; let v21; let v22; let v23; let v24; let v25; let v26; let v27; let v28; let v29; let v30; let v31; let v32; let v33; let v34; let v35; let v36; let v37; let v38; let v39; case 1: }
```
