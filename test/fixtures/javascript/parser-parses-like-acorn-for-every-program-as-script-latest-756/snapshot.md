## tokenizes: tokens

```
name[0,3] name[4,6] ;[6,7] name[8,11] name[12,14] ;[14,15] name[16,19] name[20,22] ;[22,23] name[24,27] name[28,30] ;[30,31] name[32,35] name[36,38] ;[38,39] name[40,43] name[44,46] ;[46,47] name[48,51] name[52,54] ;[54,55] name[56,59] name[60,62] ;[62,63] name[64,67] name[68,70] ;[70,71] name[72,75] name[76,78] ;[78,79] name[80,83] name[84,87] ;[87,88] name[89,92] name[93,96] ;[96,97] name[98,101] name[102,105] ;[105,106] name[107,110] name[111,114] ;[114,115] name[116,119] name[120,123] ;[123,124] name[125,128] name[129,132] ;[132,133] name[134,137] name[138,141] ;[141,142] name[143,146] name[147,150] ;[150,151] name[152,155] name[156,159] ;[159,160] name[161,164] name[165,168] ;[168,169] name[170,173] name[174,177] ;[177,178] name[179,182] name[183,186] ;[186,187] name[188,191] name[192,195] ;[195,196] name[197,200] name[201,204] ;[204,205] name[206,209] name[210,213] ;[213,214] name[215,218] name[219,222] ;[222,223] name[224,227] name[228,231] ;[231,232] name[233,236] name[237,240] ;[240,241] name[242,245] name[246,249] ;[249,250] name[251,254] name[255,258] ;[258,259] name[260,263] name[264,267] ;[267,268] name[269,272] name[273,276] ;[276,277] name[278,281] name[282,285] ;[285,286] name[287,290] name[291,294] ;[294,295] name[296,299] name[300,303] ;[303,304] name[305,308] name[309,312] ;[312,313] name[314,317] name[318,321] ;[321,322] name[323,326] name[327,330] ;[330,331] name[332,335] name[336,339] ;[339,340] name[341,344] name[345,348] ;[348,349] end=349
```

## parses: tree

```
Program[0,349] sourceType="module"
  body[0]: VariableDeclaration[0,7] kind="let"
    declarations: VariableDeclarator[4,6]
      id: Identifier[4,6] name="v0"
  body[1]: VariableDeclaration[8,15] kind="let"
    declarations: VariableDeclarator[12,14]
      id: Identifier[12,14] name="v1"
  body[2]: VariableDeclaration[16,23] kind="let"
    declarations: VariableDeclarator[20,22]
      id: Identifier[20,22] name="v2"
  body[3]: VariableDeclaration[24,31] kind="let"
    declarations: VariableDeclarator[28,30]
      id: Identifier[28,30] name="v3"
  body[4]: VariableDeclaration[32,39] kind="let"
    declarations: VariableDeclarator[36,38]
      id: Identifier[36,38] name="v4"
  body[5]: VariableDeclaration[40,47] kind="let"
    declarations: VariableDeclarator[44,46]
      id: Identifier[44,46] name="v5"
  body[6]: VariableDeclaration[48,55] kind="let"
    declarations: VariableDeclarator[52,54]
      id: Identifier[52,54] name="v6"
  body[7]: VariableDeclaration[56,63] kind="let"
    declarations: VariableDeclarator[60,62]
      id: Identifier[60,62] name="v7"
  body[8]: VariableDeclaration[64,71] kind="let"
    declarations: VariableDeclarator[68,70]
      id: Identifier[68,70] name="v8"
  body[9]: VariableDeclaration[72,79] kind="let"
    declarations: VariableDeclarator[76,78]
      id: Identifier[76,78] name="v9"
  body[10]: VariableDeclaration[80,88] kind="let"
    declarations: VariableDeclarator[84,87]
      id: Identifier[84,87] name="v10"
  body[11]: VariableDeclaration[89,97] kind="let"
    declarations: VariableDeclarator[93,96]
      id: Identifier[93,96] name="v11"
  body[12]: VariableDeclaration[98,106] kind="let"
    declarations: VariableDeclarator[102,105]
      id: Identifier[102,105] name="v12"
  body[13]: VariableDeclaration[107,115] kind="let"
    declarations: VariableDeclarator[111,114]
      id: Identifier[111,114] name="v13"
  body[14]: VariableDeclaration[116,124] kind="let"
    declarations: VariableDeclarator[120,123]
      id: Identifier[120,123] name="v14"
  body[15]: VariableDeclaration[125,133] kind="let"
    declarations: VariableDeclarator[129,132]
      id: Identifier[129,132] name="v15"
  body[16]: VariableDeclaration[134,142] kind="let"
    declarations: VariableDeclarator[138,141]
      id: Identifier[138,141] name="v16"
  body[17]: VariableDeclaration[143,151] kind="let"
    declarations: VariableDeclarator[147,150]
      id: Identifier[147,150] name="v17"
  body[18]: VariableDeclaration[152,160] kind="let"
    declarations: VariableDeclarator[156,159]
      id: Identifier[156,159] name="v18"
  body[19]: VariableDeclaration[161,169] kind="let"
    declarations: VariableDeclarator[165,168]
      id: Identifier[165,168] name="v19"
  body[20]: VariableDeclaration[170,178] kind="let"
    declarations: VariableDeclarator[174,177]
      id: Identifier[174,177] name="v20"
  body[21]: VariableDeclaration[179,187] kind="let"
    declarations: VariableDeclarator[183,186]
      id: Identifier[183,186] name="v21"
  body[22]: VariableDeclaration[188,196] kind="let"
    declarations: VariableDeclarator[192,195]
      id: Identifier[192,195] name="v22"
  body[23]: VariableDeclaration[197,205] kind="let"
    declarations: VariableDeclarator[201,204]
      id: Identifier[201,204] name="v23"
  body[24]: VariableDeclaration[206,214] kind="let"
    declarations: VariableDeclarator[210,213]
      id: Identifier[210,213] name="v24"
  body[25]: VariableDeclaration[215,223] kind="let"
    declarations: VariableDeclarator[219,222]
      id: Identifier[219,222] name="v25"
  body[26]: VariableDeclaration[224,232] kind="let"
    declarations: VariableDeclarator[228,231]
      id: Identifier[228,231] name="v26"
  body[27]: VariableDeclaration[233,241] kind="let"
    declarations: VariableDeclarator[237,240]
      id: Identifier[237,240] name="v27"
  body[28]: VariableDeclaration[242,250] kind="let"
    declarations: VariableDeclarator[246,249]
      id: Identifier[246,249] name="v28"
  body[29]: VariableDeclaration[251,259] kind="let"
    declarations: VariableDeclarator[255,258]
      id: Identifier[255,258] name="v29"
  body[30]: VariableDeclaration[260,268] kind="let"
    declarations: VariableDeclarator[264,267]
      id: Identifier[264,267] name="v30"
  body[31]: VariableDeclaration[269,277] kind="let"
    declarations: VariableDeclarator[273,276]
      id: Identifier[273,276] name="v31"
  body[32]: VariableDeclaration[278,286] kind="let"
    declarations: VariableDeclarator[282,285]
      id: Identifier[282,285] name="v32"
  body[33]: VariableDeclaration[287,295] kind="let"
    declarations: VariableDeclarator[291,294]
      id: Identifier[291,294] name="v33"
  body[34]: VariableDeclaration[296,304] kind="let"
    declarations: VariableDeclarator[300,303]
      id: Identifier[300,303] name="v34"
  body[35]: VariableDeclaration[305,313] kind="let"
    declarations: VariableDeclarator[309,312]
      id: Identifier[309,312] name="v35"
  body[36]: VariableDeclaration[314,322] kind="let"
    declarations: VariableDeclarator[318,321]
      id: Identifier[318,321] name="v36"
  body[37]: VariableDeclaration[323,331] kind="let"
    declarations: VariableDeclarator[327,330]
      id: Identifier[327,330] name="v37"
  body[38]: VariableDeclaration[332,340] kind="let"
    declarations: VariableDeclarator[336,339]
      id: Identifier[336,339] name="v38"
  body[39]: VariableDeclaration[341,349] kind="let"
    declarations: VariableDeclarator[345,348]
      id: Identifier[345,348] name="v39"
```

## prints {"mode":"beautify"}: code

```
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
```

## prints {"mode":"minify"}: code

```
let v0;let v1;let v2;let v3;let v4;let v5;let v6;let v7;let v8;let v9;let v10;let v11;let v12;let v13;let v14;let v15;let v16;let v17;let v18;let v19;let v20;let v21;let v22;let v23;let v24;let v25;let v26;let v27;let v28;let v29;let v30;let v31;let v32;let v33;let v34;let v35;let v36;let v37;let v38;let v39;
```

## prints {"mode":"copy"}: code

```
let v0; let v1; let v2; let v3; let v4; let v5; let v6; let v7; let v8; let v9; let v10; let v11; let v12; let v13; let v14; let v15; let v16; let v17; let v18; let v19; let v20; let v21; let v22; let v23; let v24; let v25; let v26; let v27; let v28; let v29; let v30; let v31; let v32; let v33; let v34; let v35; let v36; let v37; let v38; let v39;
```
