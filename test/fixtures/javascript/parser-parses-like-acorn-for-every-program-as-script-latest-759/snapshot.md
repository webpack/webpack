## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] name[19,22] name[23,25] ;[25,26] name[27,30] name[31,33] ;[33,34] name[35,38] name[39,41] ;[41,42] name[43,46] name[47,49] ;[49,50] name[51,54] name[55,57] ;[57,58] name[59,62] name[63,65] ;[65,66] name[67,70] name[71,73] ;[73,74] name[75,78] name[79,81] ;[81,82] name[83,86] name[87,89] ;[89,90] name[91,94] name[95,97] ;[97,98] name[99,102] name[103,106] ;[106,107] name[108,111] name[112,115] ;[115,116] name[117,120] name[121,124] ;[124,125] name[126,129] name[130,133] ;[133,134] name[135,138] name[139,142] ;[142,143] name[144,147] name[148,151] ;[151,152] name[153,156] name[157,160] ;[160,161] name[162,165] name[166,169] ;[169,170] name[171,174] name[175,178] ;[178,179] name[180,183] name[184,187] ;[187,188] name[189,192] name[193,196] ;[196,197] name[198,201] name[202,205] ;[205,206] name[207,210] name[211,214] ;[214,215] name[216,219] name[220,223] ;[223,224] name[225,228] name[229,232] ;[232,233] name[234,237] name[238,241] ;[241,242] name[243,246] name[247,250] ;[250,251] name[252,255] name[256,259] ;[259,260] name[261,264] name[265,268] ;[268,269] name[270,273] name[274,277] ;[277,278] name[279,282] name[283,286] ;[286,287] name[288,291] name[292,295] ;[295,296] name[297,300] name[301,304] ;[304,305] name[306,309] name[310,313] ;[313,314] name[315,318] name[319,322] ;[322,323] name[324,327] name[328,331] ;[331,332] name[333,336] name[337,340] ;[340,341] name[342,345] name[346,349] ;[349,350] name[351,354] name[355,358] ;[358,359] name[360,363] name[364,367] ;[367,368] }[369,370] }[371,372] end=372
```

## parses: tree

```
Program[0,372] sourceType="module"
  body: ClassDeclaration[0,372]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,372]
      body: StaticBlock[10,370]
        body[0]: VariableDeclaration[19,26] kind="let"
          declarations: VariableDeclarator[23,25]
            id: Identifier[23,25] name="v0"
        body[1]: VariableDeclaration[27,34] kind="let"
          declarations: VariableDeclarator[31,33]
            id: Identifier[31,33] name="v1"
        body[2]: VariableDeclaration[35,42] kind="let"
          declarations: VariableDeclarator[39,41]
            id: Identifier[39,41] name="v2"
        body[3]: VariableDeclaration[43,50] kind="let"
          declarations: VariableDeclarator[47,49]
            id: Identifier[47,49] name="v3"
        body[4]: VariableDeclaration[51,58] kind="let"
          declarations: VariableDeclarator[55,57]
            id: Identifier[55,57] name="v4"
        body[5]: VariableDeclaration[59,66] kind="let"
          declarations: VariableDeclarator[63,65]
            id: Identifier[63,65] name="v5"
        body[6]: VariableDeclaration[67,74] kind="let"
          declarations: VariableDeclarator[71,73]
            id: Identifier[71,73] name="v6"
        body[7]: VariableDeclaration[75,82] kind="let"
          declarations: VariableDeclarator[79,81]
            id: Identifier[79,81] name="v7"
        body[8]: VariableDeclaration[83,90] kind="let"
          declarations: VariableDeclarator[87,89]
            id: Identifier[87,89] name="v8"
        body[9]: VariableDeclaration[91,98] kind="let"
          declarations: VariableDeclarator[95,97]
            id: Identifier[95,97] name="v9"
        body[10]: VariableDeclaration[99,107] kind="let"
          declarations: VariableDeclarator[103,106]
            id: Identifier[103,106] name="v10"
        body[11]: VariableDeclaration[108,116] kind="let"
          declarations: VariableDeclarator[112,115]
            id: Identifier[112,115] name="v11"
        body[12]: VariableDeclaration[117,125] kind="let"
          declarations: VariableDeclarator[121,124]
            id: Identifier[121,124] name="v12"
        body[13]: VariableDeclaration[126,134] kind="let"
          declarations: VariableDeclarator[130,133]
            id: Identifier[130,133] name="v13"
        body[14]: VariableDeclaration[135,143] kind="let"
          declarations: VariableDeclarator[139,142]
            id: Identifier[139,142] name="v14"
        body[15]: VariableDeclaration[144,152] kind="let"
          declarations: VariableDeclarator[148,151]
            id: Identifier[148,151] name="v15"
        body[16]: VariableDeclaration[153,161] kind="let"
          declarations: VariableDeclarator[157,160]
            id: Identifier[157,160] name="v16"
        body[17]: VariableDeclaration[162,170] kind="let"
          declarations: VariableDeclarator[166,169]
            id: Identifier[166,169] name="v17"
        body[18]: VariableDeclaration[171,179] kind="let"
          declarations: VariableDeclarator[175,178]
            id: Identifier[175,178] name="v18"
        body[19]: VariableDeclaration[180,188] kind="let"
          declarations: VariableDeclarator[184,187]
            id: Identifier[184,187] name="v19"
        body[20]: VariableDeclaration[189,197] kind="let"
          declarations: VariableDeclarator[193,196]
            id: Identifier[193,196] name="v20"
        body[21]: VariableDeclaration[198,206] kind="let"
          declarations: VariableDeclarator[202,205]
            id: Identifier[202,205] name="v21"
        body[22]: VariableDeclaration[207,215] kind="let"
          declarations: VariableDeclarator[211,214]
            id: Identifier[211,214] name="v22"
        body[23]: VariableDeclaration[216,224] kind="let"
          declarations: VariableDeclarator[220,223]
            id: Identifier[220,223] name="v23"
        body[24]: VariableDeclaration[225,233] kind="let"
          declarations: VariableDeclarator[229,232]
            id: Identifier[229,232] name="v24"
        body[25]: VariableDeclaration[234,242] kind="let"
          declarations: VariableDeclarator[238,241]
            id: Identifier[238,241] name="v25"
        body[26]: VariableDeclaration[243,251] kind="let"
          declarations: VariableDeclarator[247,250]
            id: Identifier[247,250] name="v26"
        body[27]: VariableDeclaration[252,260] kind="let"
          declarations: VariableDeclarator[256,259]
            id: Identifier[256,259] name="v27"
        body[28]: VariableDeclaration[261,269] kind="let"
          declarations: VariableDeclarator[265,268]
            id: Identifier[265,268] name="v28"
        body[29]: VariableDeclaration[270,278] kind="let"
          declarations: VariableDeclarator[274,277]
            id: Identifier[274,277] name="v29"
        body[30]: VariableDeclaration[279,287] kind="let"
          declarations: VariableDeclarator[283,286]
            id: Identifier[283,286] name="v30"
        body[31]: VariableDeclaration[288,296] kind="let"
          declarations: VariableDeclarator[292,295]
            id: Identifier[292,295] name="v31"
        body[32]: VariableDeclaration[297,305] kind="let"
          declarations: VariableDeclarator[301,304]
            id: Identifier[301,304] name="v32"
        body[33]: VariableDeclaration[306,314] kind="let"
          declarations: VariableDeclarator[310,313]
            id: Identifier[310,313] name="v33"
        body[34]: VariableDeclaration[315,323] kind="let"
          declarations: VariableDeclarator[319,322]
            id: Identifier[319,322] name="v34"
        body[35]: VariableDeclaration[324,332] kind="let"
          declarations: VariableDeclarator[328,331]
            id: Identifier[328,331] name="v35"
        body[36]: VariableDeclaration[333,341] kind="let"
          declarations: VariableDeclarator[337,340]
            id: Identifier[337,340] name="v36"
        body[37]: VariableDeclaration[342,350] kind="let"
          declarations: VariableDeclarator[346,349]
            id: Identifier[346,349] name="v37"
        body[38]: VariableDeclaration[351,359] kind="let"
          declarations: VariableDeclarator[355,358]
            id: Identifier[355,358] name="v38"
        body[39]: VariableDeclaration[360,368] kind="let"
          declarations: VariableDeclarator[364,367]
            id: Identifier[364,367] name="v39"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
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
}
```

## prints {"mode":"minify"}: code

```
class A{static{let v0;let v1;let v2;let v3;let v4;let v5;let v6;let v7;let v8;let v9;let v10;let v11;let v12;let v13;let v14;let v15;let v16;let v17;let v18;let v19;let v20;let v21;let v22;let v23;let v24;let v25;let v26;let v27;let v28;let v29;let v30;let v31;let v32;let v33;let v34;let v35;let v36;let v37;let v38;let v39}}
```

## prints {"mode":"copy"}: code

```
class A { static { let v0; let v1; let v2; let v3; let v4; let v5; let v6; let v7; let v8; let v9; let v10; let v11; let v12; let v13; let v14; let v15; let v16; let v17; let v18; let v19; let v20; let v21; let v22; let v23; let v24; let v25; let v26; let v27; let v28; let v29; let v30; let v31; let v32; let v33; let v34; let v35; let v36; let v37; let v38; let v39; } }
```
