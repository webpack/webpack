## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,17] name[18,19] =[19,20] [[20,21] num[21,22] ,[22,23] ,[23,24] name[24,25] ([25,26] )[26,27] ][27,28] ;[28,29] return[29,35] [[35,36] name[36,37] .[37,38] name[38,39] ,[39,40] name[40,41] ][41,42] }[42,43] function[43,51] name[52,53] ([53,54] name[54,55] )[55,56] {[56,57] name[57,60] name[61,62] =[62,63] {[63,64] ...[64,67] name[67,68] }[68,69] ;[69,70] return[70,76] [[76,77] name[77,78] .[78,79] name[79,80] ,[80,81] name[81,82] ][82,83] }[83,84] function[84,92] name[93,94] ([94,95] name[95,96] )[96,97] {[97,98] name[98,101] name[102,103] =[103,104] {[104,105] name[105,108] name[109,110] ([110,111] )[111,112] {[112,113] return[113,119] num[120,121] }[121,122] }[122,123] ;[123,124] return[124,130] [[130,131] name[131,132] .[132,133] name[133,134] ,[134,135] name[135,136] ][136,137] }[137,138] function[138,146] name[147,148] ([148,149] name[149,150] )[150,151] {[151,152] name[152,155] name[156,157] =[157,158] {[158,159] [[159,160] name[160,161] ][161,162] :[162,163] num[163,164] }[164,165] ;[165,166] return[166,172] [[172,173] name[173,174] .[174,175] name[175,176] ,[176,177] name[177,178] ][178,179] }[179,180] function[180,188] name[189,190] ([190,191] name[191,192] )[192,193] {[193,194] name[194,197] name[198,199] =[199,200] {[200,201] name[201,202] ([202,203] )[203,204] {[204,205] }[205,206] }[206,207] ;[207,208] return[208,214] [[214,215] name[215,216] .[216,217] name[217,218] ,[218,219] name[219,220] ][220,221] }[221,222] function[222,230] name[231,232] ([232,233] name[233,234] )[234,235] {[235,236] name[236,239] name[240,241] =[241,242] [[242,243] num[243,244] ][244,245] ;[245,246] return[246,252] [[252,253] name[253,254] .[254,255] name[255,256] ,[256,257] comment[257,265|259,263|257,259]/* name[265,266] ][266,267] }[267,268] function[268,276] name[277,278] ([278,279] name[279,280] )[280,281] {[281,282] name[282,285] name[286,287] =[287,288] [[288,289] num[289,290] ][290,291] ;[291,292] return[292,298] [[298,299] name[299,300] .[300,301] name[301,302] ,[302,303] delete[303,309] name[310,311] ][311,312] }[312,313] function[313,321] name[322,323] ([323,324] name[324,325] )[325,326] {[326,327] name[327,330] name[331,332] =[332,333] [[333,334] num[334,335] ][335,336] ;[336,337] return[337,343] [[343,344] name[344,345] .[345,346] name[346,347] ,[347,348] ([348,349] )[349,350] =>[350,352] name[352,353] ][353,354] }[354,355] function[355,363] name[364,365] ([365,366] name[366,367] )[367,368] {[368,369] name[369,372] name[373,374] =[374,375] [[375,376] num[376,377] ,[377,378] ,[378,379] num[379,380] ][380,381] ;[381,382] return[382,388] [[388,389] name[389,390] .[390,391] name[391,392] ,[392,393] name[393,394] ][394,395] }[395,396] end=396
```

## parses: tree

```
Program[0,396] sourceType="script"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,43]
      body[0]: VariableDeclaration[14,29] kind="let"
        declarations: VariableDeclarator[18,28]
          id: Identifier[18,19] name="A"
          init: ArrayExpression[20,28]
            elements[0]: Literal[21,22] value=1 raw="1"
            elements[1]: null
            elements[2]: CallExpression[24,27]
              callee: Identifier[24,25] name="g"
      body[1]: ReturnStatement[29,42]
        argument: ArrayExpression[35,42]
          elements[0]: MemberExpression[36,39]
            object: Identifier[36,37] name="n"
            property: Identifier[38,39] name="y"
          elements[1]: Identifier[40,41] name="A"
  body[1]: FunctionDeclaration[43,84]
    id: Identifier[52,53] name="k"
    params: Identifier[54,55] name="n"
    body: BlockStatement[56,84]
      body[0]: VariableDeclaration[57,70] kind="let"
        declarations: VariableDeclarator[61,69]
          id: Identifier[61,62] name="B"
          init: ObjectExpression[63,69]
            properties: SpreadElement[64,68]
              argument: Identifier[67,68] name="n"
      body[1]: ReturnStatement[70,83]
        argument: ArrayExpression[76,83]
          elements[0]: MemberExpression[77,80]
            object: Identifier[77,78] name="n"
            property: Identifier[79,80] name="y"
          elements[1]: Identifier[81,82] name="B"
  body[2]: FunctionDeclaration[84,138]
    id: Identifier[93,94] name="m"
    params: Identifier[95,96] name="n"
    body: BlockStatement[97,138]
      body[0]: VariableDeclaration[98,124] kind="let"
        declarations: VariableDeclarator[102,123]
          id: Identifier[102,103] name="C"
          init: ObjectExpression[104,123]
            properties: Property[105,122] kind="get"
              key: Identifier[109,110] name="x"
              value: FunctionExpression[110,122]
                body: BlockStatement[112,122]
                  body: ReturnStatement[113,121]
                    argument: Literal[120,121] value=1 raw="1"
      body[1]: ReturnStatement[124,137]
        argument: ArrayExpression[130,137]
          elements[0]: MemberExpression[131,134]
            object: Identifier[131,132] name="n"
            property: Identifier[133,134] name="y"
          elements[1]: Identifier[135,136] name="C"
  body[3]: FunctionDeclaration[138,180]
    id: Identifier[147,148] name="o"
    params: Identifier[149,150] name="n"
    body: BlockStatement[151,180]
      body[0]: VariableDeclaration[152,166] kind="let"
        declarations: VariableDeclarator[156,165]
          id: Identifier[156,157] name="D"
          init: ObjectExpression[158,165]
            properties: Property[159,164] computed kind="init"
              key: Identifier[160,161] name="n"
              value: Literal[163,164] value=1 raw="1"
      body[1]: ReturnStatement[166,179]
        argument: ArrayExpression[172,179]
          elements[0]: MemberExpression[173,176]
            object: Identifier[173,174] name="n"
            property: Identifier[175,176] name="y"
          elements[1]: Identifier[177,178] name="D"
  body[4]: FunctionDeclaration[180,222]
    id: Identifier[189,190] name="p"
    params: Identifier[191,192] name="n"
    body: BlockStatement[193,222]
      body[0]: VariableDeclaration[194,208] kind="let"
        declarations: VariableDeclarator[198,207]
          id: Identifier[198,199] name="E"
          init: ObjectExpression[200,207]
            properties: Property[201,206] method kind="init"
              key: Identifier[201,202] name="f"
              value: FunctionExpression[202,206]
                body: BlockStatement[204,206]
      body[1]: ReturnStatement[208,221]
        argument: ArrayExpression[214,221]
          elements[0]: MemberExpression[215,218]
            object: Identifier[215,216] name="n"
            property: Identifier[217,218] name="y"
          elements[1]: Identifier[219,220] name="E"
  body[5]: FunctionDeclaration[222,268]
    id: Identifier[231,232] name="q"
    params: Identifier[233,234] name="n"
    body: BlockStatement[235,268]
      body[0]: VariableDeclaration[236,246] kind="let"
        declarations: VariableDeclarator[240,245]
          id: Identifier[240,241] name="F"
          init: ArrayExpression[242,245]
            elements: Literal[243,244] value=1 raw="1"
      body[1]: ReturnStatement[246,267]
        argument: ArrayExpression[252,267]
          elements[0]: MemberExpression[253,256]
            object: Identifier[253,254] name="n"
            property: Identifier[255,256] name="y"
          elements[1]: Identifier[265,266] name="F"
  body[6]: FunctionDeclaration[268,313]
    id: Identifier[277,278] name="r"
    params: Identifier[279,280] name="n"
    body: BlockStatement[281,313]
      body[0]: VariableDeclaration[282,292] kind="let"
        declarations: VariableDeclarator[286,291]
          id: Identifier[286,287] name="H"
          init: ArrayExpression[288,291]
            elements: Literal[289,290] value=1 raw="1"
      body[1]: ReturnStatement[292,312]
        argument: ArrayExpression[298,312]
          elements[0]: MemberExpression[299,302]
            object: Identifier[299,300] name="n"
            property: Identifier[301,302] name="y"
          elements[1]: UnaryExpression[303,311] prefix operator="delete"
            argument: Identifier[310,311] name="H"
  body[7]: FunctionDeclaration[313,355]
    id: Identifier[322,323] name="s"
    params: Identifier[324,325] name="n"
    body: BlockStatement[326,355]
      body[0]: VariableDeclaration[327,337] kind="let"
        declarations: VariableDeclarator[331,336]
          id: Identifier[331,332] name="I"
          init: ArrayExpression[333,336]
            elements: Literal[334,335] value=1 raw="1"
      body[1]: ReturnStatement[337,354]
        argument: ArrayExpression[343,354]
          elements[0]: MemberExpression[344,347]
            object: Identifier[344,345] name="n"
            property: Identifier[346,347] name="y"
          elements[1]: ArrowFunctionExpression[348,353] expression
            body: Identifier[352,353] name="I"
  body[8]: FunctionDeclaration[355,396]
    id: Identifier[364,365] name="t"
    params: Identifier[366,367] name="n"
    body: BlockStatement[368,396]
      body[0]: VariableDeclaration[369,382] kind="let"
        declarations: VariableDeclarator[373,381]
          id: Identifier[373,374] name="J"
          init: ArrayExpression[375,381]
            elements[0]: Literal[376,377] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[379,380] value=2 raw="2"
      body[1]: ReturnStatement[382,395]
        argument: ArrayExpression[388,395]
          elements[0]: MemberExpression[389,392]
            object: Identifier[389,390] name="n"
            property: Identifier[391,392] name="y"
          elements[1]: Identifier[393,394] name="J"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:303)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){let t=[1,,g()];return[n.y,t]}function k(n){let t={...n};return[n.y,t]}function m(n){let t={get x(){return 1}};return[n.y,t]}function o(n){let t={[n]:1};return[n.y,t]}function p(n){let t={f(){}};return[n.y,t]}function q(n){let t=[1];return[n.y,/*! c */t]}function r(n){return[n.y,!1]}function s(n){let t=[1];return[n.y,()=>t]}function t(n){return[n.y,[1,,2]]}
```
