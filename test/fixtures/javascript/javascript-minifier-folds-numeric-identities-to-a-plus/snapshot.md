## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] name[14,24] ,[24,25] {[26,27] name[29,30] :[30,31] string[32,35|33,34]="3" ,[35,36] name[38,39] :[39,40] {[41,42] name[43,50] :[50,51] ([52,53] )[53,54] =>[55,57] num[58,59] }[60,61] ,[61,62] name[64,65] :[65,66] +/-[67,68] num[68,69] ,[69,70] name[72,73] :[73,74] num[75,76] ,[76,77] name[79,80] :[80,81] {[82,83] name[84,85] :[85,86] ([87,88] )[88,89] =>[90,92] string[93,96|94,95]="4" }[97,98] }[99,100] )[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] *[117,118] num[119,120] ,[120,121] name[122,123] +/-[124,125] num[126,127] ,[127,128] num[129,130] *[131,132] name[133,134] /[135,136] num[137,138] ,[138,139] num[140,141] /[142,143] ([144,145] name[145,146] *[147,148] num[149,150] )[150,151] ,[151,152] num[153,154] /[155,156] ([157,158] name[158,159] +/-[160,161] num[162,163] )[163,164] )[164,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] name[179,180] +/-[181,182] name[183,184] *[185,186] num[187,188] ,[188,189] ([190,191] name[191,192] *[193,194] num[195,196] )[196,197] .[197,198] name[198,205] ([205,206] num[206,207] )[207,208] ,[208,209] +/-[210,211] name[211,212] *[213,214] num[215,216] ,[216,217] name[218,219] *[220,221] num[222,223] *[224,225] name[226,227] ,[227,228] name[229,230] *[231,232] ([233,234] name[234,235] *[236,237] num[238,239] )[239,240] )[240,241] ;[241,242] name[243,250] .[250,251] name[251,254] ([254,255] name[255,256] +/-[257,258] ([259,260] name[260,261] +/-[262,263] num[264,265] )[265,266] ,[266,267] ([268,269] name[269,270] *[271,272] num[273,274] )[274,275] **[276,278] num[279,280] ,[280,281] num[282,283] **[284,286] ([287,288] name[288,289] *[290,291] num[292,293] )[293,294] ,[294,295] name[296,297] .[297,298] name[298,299] ([299,300] )[300,301] *[302,303] num[304,305] ,[305,306] name[307,308] .[308,309] name[309,310] *[311,312] num[313,314] )[314,315] ;[315,316] name[317,324] .[324,325] name[325,328] ([328,329] +/-[329,330] name[330,331] *[332,333] num[334,335] ,[335,336] ([337,338] name[338,339] |[340,341] num[342,343] )[343,344] *[345,346] num[347,348] ,[348,349] ([350,351] name[351,352] <</>>/>>>[353,356] num[357,358] )[358,359] /[360,361] num[362,363] ,[363,364] !/~[365,366] name[366,367] *[368,369] num[370,371] ,[371,372] +/-[373,374] ([374,375] name[375,376] *[377,378] num[379,380] )[380,381] ,[381,382] +/-[383,384] ([384,385] name[385,386] *[387,388] num[389,390] )[390,391] )[391,392] ;[392,393] name[394,401] .[401,402] name[402,405] ([405,406] name[406,407] *[408,409] ([410,411] num[411,412] *[413,414] name[415,416] /[417,418] num[419,420] )[420,421] ,[421,422] name[423,424] *[425,426] ([427,428] +/-[428,429] name[429,430] *[431,432] name[433,434] *[435,436] num[437,438] )[438,439] ,[439,440] `[441,442] template[442,442] ${[442,444] name[444,445] *[446,447] num[448,449] }[449,450] template[450,450] `[450,451] ,[451,452] name[453,454] ?[455,456] name[457,458] *[459,460] num[461,462] :[463,464] name[465,466] +/-[467,468] num[469,470] )[470,471] ;[471,472] end=473
```

## parses: tree

```
Program[0,473] sourceType="module"
  body[0]: ExpressionStatement[0,102]
    expression: CallExpression[0,101]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="assign"
      arguments[0]: Identifier[14,24] name="globalThis"
      arguments[1]: ObjectExpression[26,100]
        properties[0]: Property[29,35] kind="init"
          key: Identifier[29,30] name="a"
          value: Literal[32,35] value="3" raw="\"3\""
        properties[1]: Property[38,61] kind="init"
          key: Identifier[38,39] name="b"
          value: ObjectExpression[41,61]
            properties: Property[43,59] kind="init"
              key: Identifier[43,50] name="valueOf"
              value: ArrowFunctionExpression[52,59] expression
                body: Literal[58,59] value=2 raw="2"
        properties[2]: Property[64,69] kind="init"
          key: Identifier[64,65] name="c"
          value: UnaryExpression[67,69] prefix operator="-"
            argument: Literal[68,69] value=0 raw="0"
        properties[3]: Property[72,76] kind="init"
          key: Identifier[72,73] name="y"
          value: Literal[75,76] value=1 raw="1"
        properties[4]: Property[79,98] kind="init"
          key: Identifier[79,80] name="o"
          value: ObjectExpression[82,98]
            properties: Property[84,96] kind="init"
              key: Identifier[84,85] name="f"
              value: ArrowFunctionExpression[87,96] expression
                body: Literal[93,96] value="4" raw="\"4\""
  body[1]: ExpressionStatement[103,166]
    expression: CallExpression[103,165]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments[0]: BinaryExpression[115,120] operator="*"
        left: Identifier[115,116] name="a"
        right: Literal[119,120] value=1 raw="1"
      arguments[1]: BinaryExpression[122,127] operator="-"
        left: Identifier[122,123] name="b"
        right: Literal[126,127] value=0 raw="0"
      arguments[2]: BinaryExpression[129,138] operator="/"
        left: BinaryExpression[129,134] operator="*"
          left: Literal[129,130] value=1 raw="1"
          right: Identifier[133,134] name="c"
        right: Literal[137,138] value=1 raw="1"
      arguments[3]: BinaryExpression[140,151] operator="/"
        left: Literal[140,141] value=1 raw="1"
        right: BinaryExpression[145,150] operator="*"
          left: Identifier[145,146] name="c"
          right: Literal[149,150] value=1 raw="1"
      arguments[4]: BinaryExpression[153,164] operator="/"
        left: Literal[153,154] value=1 raw="1"
        right: BinaryExpression[158,163] operator="-"
          left: Identifier[158,159] name="c"
          right: Literal[162,163] value=0 raw="0"
  body[2]: ExpressionStatement[167,242]
    expression: CallExpression[167,241]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments[0]: BinaryExpression[179,188] operator="+"
        left: Identifier[179,180] name="y"
        right: BinaryExpression[183,188] operator="*"
          left: Identifier[183,184] name="a"
          right: Literal[187,188] value=1 raw="1"
      arguments[1]: CallExpression[190,208]
        callee: MemberExpression[190,205]
          object: BinaryExpression[191,196] operator="*"
            left: Identifier[191,192] name="a"
            right: Literal[195,196] value=1 raw="1"
          property: Identifier[198,205] name="toFixed"
        arguments: Literal[206,207] value=1 raw="1"
      arguments[2]: BinaryExpression[210,216] operator="*"
        left: UnaryExpression[210,212] prefix operator="-"
          argument: Identifier[211,212] name="a"
        right: Literal[215,216] value=1 raw="1"
      arguments[3]: BinaryExpression[218,227] operator="*"
        left: BinaryExpression[218,223] operator="*"
          left: Identifier[218,219] name="a"
          right: Literal[222,223] value=1 raw="1"
        right: Identifier[226,227] name="y"
      arguments[4]: BinaryExpression[229,240] operator="*"
        left: Identifier[229,230] name="y"
        right: BinaryExpression[234,239] operator="*"
          left: Identifier[234,235] name="a"
          right: Literal[238,239] value=1 raw="1"
  body[3]: ExpressionStatement[243,316]
    expression: CallExpression[243,315]
      callee: MemberExpression[243,254]
        object: Identifier[243,250] name="console"
        property: Identifier[251,254] name="log"
      arguments[0]: BinaryExpression[255,266] operator="-"
        left: Identifier[255,256] name="y"
        right: BinaryExpression[260,265] operator="-"
          left: Identifier[260,261] name="a"
          right: Literal[264,265] value=0 raw="0"
      arguments[1]: BinaryExpression[268,280] operator="**"
        left: BinaryExpression[269,274] operator="*"
          left: Identifier[269,270] name="a"
          right: Literal[273,274] value=1 raw="1"
        right: Literal[279,280] value=2 raw="2"
      arguments[2]: BinaryExpression[282,294] operator="**"
        left: Literal[282,283] value=2 raw="2"
        right: BinaryExpression[288,293] operator="*"
          left: Identifier[288,289] name="a"
          right: Literal[292,293] value=1 raw="1"
      arguments[3]: BinaryExpression[296,305] operator="*"
        left: CallExpression[296,301]
          callee: MemberExpression[296,299]
            object: Identifier[296,297] name="o"
            property: Identifier[298,299] name="f"
        right: Literal[304,305] value=1 raw="1"
      arguments[4]: BinaryExpression[307,314] operator="*"
        left: MemberExpression[307,310]
          object: Identifier[307,308] name="o"
          property: Identifier[309,310] name="f"
        right: Literal[313,314] value=1 raw="1"
  body[4]: ExpressionStatement[317,393]
    expression: CallExpression[317,392]
      callee: MemberExpression[317,328]
        object: Identifier[317,324] name="console"
        property: Identifier[325,328] name="log"
      arguments[0]: BinaryExpression[329,335] operator="*"
        left: UnaryExpression[329,331] prefix operator="+"
          argument: Identifier[330,331] name="a"
        right: Literal[334,335] value=1 raw="1"
      arguments[1]: BinaryExpression[337,348] operator="*"
        left: BinaryExpression[338,343] operator="|"
          left: Identifier[338,339] name="y"
          right: Literal[342,343] value=0 raw="0"
        right: Literal[347,348] value=1 raw="1"
      arguments[2]: BinaryExpression[350,363] operator="/"
        left: BinaryExpression[351,358] operator=">>>"
          left: Identifier[351,352] name="y"
          right: Literal[357,358] value=0 raw="0"
        right: Literal[362,363] value=1 raw="1"
      arguments[3]: BinaryExpression[365,371] operator="*"
        left: UnaryExpression[365,367] prefix operator="!"
          argument: Identifier[366,367] name="a"
        right: Literal[370,371] value=1 raw="1"
      arguments[4]: UnaryExpression[373,381] prefix operator="-"
        argument: BinaryExpression[375,380] operator="*"
          left: Identifier[375,376] name="a"
          right: Literal[379,380] value=1 raw="1"
      arguments[5]: UnaryExpression[383,391] prefix operator="+"
        argument: BinaryExpression[385,390] operator="*"
          left: Identifier[385,386] name="a"
          right: Literal[389,390] value=1 raw="1"
  body[5]: ExpressionStatement[394,472]
    expression: CallExpression[394,471]
      callee: MemberExpression[394,405]
        object: Identifier[394,401] name="console"
        property: Identifier[402,405] name="log"
      arguments[0]: BinaryExpression[406,421] operator="*"
        left: Identifier[406,407] name="y"
        right: BinaryExpression[411,420] operator="/"
          left: BinaryExpression[411,416] operator="*"
            left: Literal[411,412] value=1 raw="1"
            right: Identifier[415,416] name="c"
          right: Literal[419,420] value=1 raw="1"
      arguments[1]: BinaryExpression[423,439] operator="*"
        left: Identifier[423,424] name="y"
        right: BinaryExpression[428,438] operator="*"
          left: BinaryExpression[428,434] operator="*"
            left: UnaryExpression[428,430] prefix operator="+"
              argument: Identifier[429,430] name="a"
            right: Identifier[433,434] name="y"
          right: Literal[437,438] value=1 raw="1"
      arguments[2]: TemplateLiteral[441,451]
        quasis[0]: TemplateElement[442,442] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[450,450] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[444,449] operator="*"
          left: Identifier[444,445] name="a"
          right: Literal[448,449] value=1 raw="1"
      arguments[3]: ConditionalExpression[453,470]
        test: Identifier[453,454] name="y"
        consequent: BinaryExpression[457,462] operator="*"
          left: Identifier[457,458] name="b"
          right: Literal[461,462] value=1 raw="1"
        alternate: BinaryExpression[465,470] operator="-"
          left: Identifier[465,466] name="c"
          right: Literal[469,470] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
Object.assign(globalThis, {
  a: "3",
  b: { valueOf: () => 2 },
  c: -0,
  y: 1,
  o: { f: () => "4" },
});
console.log(a * 1, b - 0, 1 * c / 1, 1 / (c * 1), 1 / (c - 0));
console.log(y + a * 1, (a * 1).toFixed(1), -a * 1, a * 1 * y, y * (a * 1));
console.log(y - (a - 0), (a * 1) ** 2, 2 ** (a * 1), o.f() * 1, o.f * 1);
console.log(+a * 1, (y | 0) * 1, (y >>> 0) / 1, !a * 1, -(a * 1), +(a * 1));
console.log(y * (1 * c / 1), y * (+a * y * 1), `${a * 1}`, y ? b * 1 : c - 0);
```

## prints {"mode":"minify"}: code

```
Object.assign(globalThis,{a:"3",b:{valueOf:()=>2},c:-0,y:1,o:{f:()=>"4"}});console.log(a*1,b-0,1*c/1,1/(c*1),1/(c-0));console.log(y+a*1,(a*1).toFixed(1),-a*1,a*1*y,y*(a*1));console.log(y-(a-0),(a*1)**2,2**(a*1),o.f()*1,o.f*1);console.log(+a*1,(y|0)*1,(y>>>0)/1,!a*1,-(a*1),+(a*1));console.log(y*(1*c/1),y*(+a*y*1),`${a*1}`,y?b*1:c-0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.assign(globalThis,{a:"3",b:{valueOf:()=>2},c:-0,y:1,o:{f:()=>"4"}}),console.log(a*1,b-0,1*c/1,1/(c*1),1/(c-0)),console.log(y+a*1,(a*1).toFixed(1),-a*1,a*1*y,y*(a*1)),console.log(y-(a-0),(a*1)**2,2**(a*1),o.f()*1,o.f*1),console.log(+a,y|0,y>>>0,+!a,-a*1,+(a*1)),console.log(y*(1*c/1),y*(+a*y),`${a*1}`,y?b*1:c-0);
```

## prints {"mode":"copy"}: code

```
Object.assign(globalThis, {
	a: "3",
	b: { valueOf: () => 2 },
	c: -0,
	y: 1,
	o: { f: () => "4" }
});
console.log(a * 1, b - 0, 1 * c / 1, 1 / (c * 1), 1 / (c - 0));
console.log(y + a * 1, (a * 1).toFixed(1), -a * 1, a * 1 * y, y * (a * 1));
console.log(y - (a - 0), (a * 1) ** 2, 2 ** (a * 1), o.f() * 1, o.f * 1);
console.log(+a * 1, (y | 0) * 1, (y >>> 0) / 1, !a * 1, -(a * 1), +(a * 1));
console.log(y * (1 * c / 1), y * (+a * y * 1), `${a * 1}`, y ? b * 1 : c - 0);

```
