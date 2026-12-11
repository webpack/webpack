## tokenizes: tokens

```
{[0,1] name[2,5] name[6,8] ;[8,9] name[10,13] name[14,16] ;[16,17] name[18,21] name[22,24] ;[24,25] name[26,29] name[30,32] ;[32,33] name[34,37] name[38,40] ;[40,41] name[42,45] name[46,48] ;[48,49] name[50,53] name[54,56] ;[56,57] name[58,61] name[62,64] ;[64,65] name[66,69] name[70,72] ;[72,73] name[74,77] name[78,80] ;[80,81] name[82,85] name[86,89] ;[89,90] name[91,94] name[95,98] ;[98,99] name[100,103] name[104,107] ;[107,108] name[109,112] name[113,116] ;[116,117] name[118,121] name[122,125] ;[125,126] name[127,130] name[131,134] ;[134,135] name[136,139] name[140,143] ;[143,144] name[145,148] name[149,152] ;[152,153] name[154,157] name[158,161] ;[161,162] name[163,166] name[167,170] ;[170,171] name[172,175] name[176,179] ;[179,180] name[181,184] name[185,188] ;[188,189] name[190,193] name[194,197] ;[197,198] name[199,202] name[203,206] ;[206,207] name[208,211] name[212,215] ;[215,216] name[217,220] name[221,224] ;[224,225] name[226,229] name[230,233] ;[233,234] name[235,238] name[239,242] ;[242,243] name[244,247] name[248,251] ;[251,252] name[253,256] name[257,260] ;[260,261] name[262,265] name[266,269] ;[269,270] name[271,274] name[275,278] ;[278,279] name[280,283] name[284,287] ;[287,288] name[289,292] name[293,296] ;[296,297] name[298,301] name[302,305] ;[305,306] name[307,310] name[311,314] ;[314,315] name[316,319] name[320,323] ;[323,324] name[325,328] name[329,332] ;[332,333] name[334,337] name[338,341] ;[341,342] name[343,346] name[347,350] ;[350,351] }[352,353] end=353
```

## parses: tree

```
Program[0,353] sourceType="module"
  body: BlockStatement[0,353]
    body[0]: VariableDeclaration[2,9] kind="let"
      declarations: VariableDeclarator[6,8]
        id: Identifier[6,8] name="v0"
    body[1]: VariableDeclaration[10,17] kind="let"
      declarations: VariableDeclarator[14,16]
        id: Identifier[14,16] name="v1"
    body[2]: VariableDeclaration[18,25] kind="let"
      declarations: VariableDeclarator[22,24]
        id: Identifier[22,24] name="v2"
    body[3]: VariableDeclaration[26,33] kind="let"
      declarations: VariableDeclarator[30,32]
        id: Identifier[30,32] name="v3"
    body[4]: VariableDeclaration[34,41] kind="let"
      declarations: VariableDeclarator[38,40]
        id: Identifier[38,40] name="v4"
    body[5]: VariableDeclaration[42,49] kind="let"
      declarations: VariableDeclarator[46,48]
        id: Identifier[46,48] name="v5"
    body[6]: VariableDeclaration[50,57] kind="let"
      declarations: VariableDeclarator[54,56]
        id: Identifier[54,56] name="v6"
    body[7]: VariableDeclaration[58,65] kind="let"
      declarations: VariableDeclarator[62,64]
        id: Identifier[62,64] name="v7"
    body[8]: VariableDeclaration[66,73] kind="let"
      declarations: VariableDeclarator[70,72]
        id: Identifier[70,72] name="v8"
    body[9]: VariableDeclaration[74,81] kind="let"
      declarations: VariableDeclarator[78,80]
        id: Identifier[78,80] name="v9"
    body[10]: VariableDeclaration[82,90] kind="let"
      declarations: VariableDeclarator[86,89]
        id: Identifier[86,89] name="v10"
    body[11]: VariableDeclaration[91,99] kind="let"
      declarations: VariableDeclarator[95,98]
        id: Identifier[95,98] name="v11"
    body[12]: VariableDeclaration[100,108] kind="let"
      declarations: VariableDeclarator[104,107]
        id: Identifier[104,107] name="v12"
    body[13]: VariableDeclaration[109,117] kind="let"
      declarations: VariableDeclarator[113,116]
        id: Identifier[113,116] name="v13"
    body[14]: VariableDeclaration[118,126] kind="let"
      declarations: VariableDeclarator[122,125]
        id: Identifier[122,125] name="v14"
    body[15]: VariableDeclaration[127,135] kind="let"
      declarations: VariableDeclarator[131,134]
        id: Identifier[131,134] name="v15"
    body[16]: VariableDeclaration[136,144] kind="let"
      declarations: VariableDeclarator[140,143]
        id: Identifier[140,143] name="v16"
    body[17]: VariableDeclaration[145,153] kind="let"
      declarations: VariableDeclarator[149,152]
        id: Identifier[149,152] name="v17"
    body[18]: VariableDeclaration[154,162] kind="let"
      declarations: VariableDeclarator[158,161]
        id: Identifier[158,161] name="v18"
    body[19]: VariableDeclaration[163,171] kind="let"
      declarations: VariableDeclarator[167,170]
        id: Identifier[167,170] name="v19"
    body[20]: VariableDeclaration[172,180] kind="let"
      declarations: VariableDeclarator[176,179]
        id: Identifier[176,179] name="v20"
    body[21]: VariableDeclaration[181,189] kind="let"
      declarations: VariableDeclarator[185,188]
        id: Identifier[185,188] name="v21"
    body[22]: VariableDeclaration[190,198] kind="let"
      declarations: VariableDeclarator[194,197]
        id: Identifier[194,197] name="v22"
    body[23]: VariableDeclaration[199,207] kind="let"
      declarations: VariableDeclarator[203,206]
        id: Identifier[203,206] name="v23"
    body[24]: VariableDeclaration[208,216] kind="let"
      declarations: VariableDeclarator[212,215]
        id: Identifier[212,215] name="v24"
    body[25]: VariableDeclaration[217,225] kind="let"
      declarations: VariableDeclarator[221,224]
        id: Identifier[221,224] name="v25"
    body[26]: VariableDeclaration[226,234] kind="let"
      declarations: VariableDeclarator[230,233]
        id: Identifier[230,233] name="v26"
    body[27]: VariableDeclaration[235,243] kind="let"
      declarations: VariableDeclarator[239,242]
        id: Identifier[239,242] name="v27"
    body[28]: VariableDeclaration[244,252] kind="let"
      declarations: VariableDeclarator[248,251]
        id: Identifier[248,251] name="v28"
    body[29]: VariableDeclaration[253,261] kind="let"
      declarations: VariableDeclarator[257,260]
        id: Identifier[257,260] name="v29"
    body[30]: VariableDeclaration[262,270] kind="let"
      declarations: VariableDeclarator[266,269]
        id: Identifier[266,269] name="v30"
    body[31]: VariableDeclaration[271,279] kind="let"
      declarations: VariableDeclarator[275,278]
        id: Identifier[275,278] name="v31"
    body[32]: VariableDeclaration[280,288] kind="let"
      declarations: VariableDeclarator[284,287]
        id: Identifier[284,287] name="v32"
    body[33]: VariableDeclaration[289,297] kind="let"
      declarations: VariableDeclarator[293,296]
        id: Identifier[293,296] name="v33"
    body[34]: VariableDeclaration[298,306] kind="let"
      declarations: VariableDeclarator[302,305]
        id: Identifier[302,305] name="v34"
    body[35]: VariableDeclaration[307,315] kind="let"
      declarations: VariableDeclarator[311,314]
        id: Identifier[311,314] name="v35"
    body[36]: VariableDeclaration[316,324] kind="let"
      declarations: VariableDeclarator[320,323]
        id: Identifier[320,323] name="v36"
    body[37]: VariableDeclaration[325,333] kind="let"
      declarations: VariableDeclarator[329,332]
        id: Identifier[329,332] name="v37"
    body[38]: VariableDeclaration[334,342] kind="let"
      declarations: VariableDeclarator[338,341]
        id: Identifier[338,341] name="v38"
    body[39]: VariableDeclaration[343,351] kind="let"
      declarations: VariableDeclarator[347,350]
        id: Identifier[347,350] name="v39"
```

## prints {"mode":"beautify"}: code

```
{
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
}
```

## prints {"mode":"minify"}: code

```
{let v0;let v1;let v2;let v3;let v4;let v5;let v6;let v7;let v8;let v9;let v10;let v11;let v12;let v13;let v14;let v15;let v16;let v17;let v18;let v19;let v20;let v21;let v22;let v23;let v24;let v25;let v26;let v27;let v28;let v29;let v30;let v31;let v32;let v33;let v34;let v35;let v36;let v37;let v38;let v39}
```

## prints {"mode":"copy"}: code

```
{ let v0; let v1; let v2; let v3; let v4; let v5; let v6; let v7; let v8; let v9; let v10; let v11; let v12; let v13; let v14; let v15; let v16; let v17; let v18; let v19; let v20; let v21; let v22; let v23; let v24; let v25; let v26; let v27; let v28; let v29; let v30; let v31; let v32; let v33; let v34; let v35; let v36; let v37; let v38; let v39; }
```
