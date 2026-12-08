## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,36] ,[36,37] name[38,43] )[43,44] {[45,46] var[48,51] name[52,53] ,[53,54] name[55,56] ,[56,57] name[58,63] ;[63,64] if[66,68] ([69,70] !/~[70,71] ([71,72] ([72,73] name[73,74] =[75,76] name[77,83] .[83,84] name[84,90] )[90,91] </>/<=/>=[92,93] num[94,95] )[95,96] ||[97,99] !/~[100,101] ([101,102] ([102,103] name[103,104] =[105,106] ([107,108] name[108,113] =[114,115] name[116,122] [[122,123] name[123,128] [[128,129] num[129,130] ][130,131] ][131,132] )[132,133] .[133,134] name[134,140] )[140,141] </>/<=/>=[142,143] num[144,145] )[145,146] )[146,147] return[150,156] ;[156,157] name[159,162] .[162,163] name[163,167] ([167,168] name[168,169] ,[169,170] name[171,172] )[172,173] ;[173,174] name[176,179] .[179,180] name[180,184] ([184,185] name[185,190] [[190,191] num[191,192] ][192,193] )[193,194] ;[194,195] }[196,197] function[198,206] name[207,214] ([214,215] name[215,216] ,[216,217] name[218,219] )[219,220] {[221,222] if[224,226] ([227,228] !/~[228,229] ([229,230] name[230,231] ,[231,232] name[233,234] </>/<=/>=[235,236] num[237,238] )[238,239] ||[240,242] !/~[243,244] ([244,245] name[245,246] .[246,247] name[247,248] ||[249,251] name[252,253] .[253,254] name[254,255] )[255,256] )[256,257] return[258,264] ;[264,265] name[267,270] .[270,271] name[271,275] ([275,276] string[276,285|277,284]="grouped" )[285,286] ;[286,287] name[289,292] .[292,293] name[293,297] ([297,298] name[298,299] )[299,300] ;[300,301] }[302,303] name[304,310] ([310,311] [[311,312] [[312,313] num[313,314] ,[314,315] num[316,317] ][317,318] ][318,319] ,[319,320] [[321,322] num[322,323] ][323,324] )[324,325] ;[325,326] name[327,333] ([333,334] [[334,335] ][335,336] ,[336,337] [[338,339] num[339,340] ][340,341] )[341,342] ;[342,343] name[344,351] ([351,352] {[352,353] name[354,355] :[355,356] num[357,358] }[359,360] ,[360,361] num[362,363] )[363,364] ;[364,365] name[366,373] ([373,374] {[374,375] }[375,376] ,[376,377] num[378,379] )[379,380] ;[380,381] name[382,389] .[389,390] name[390,393] ([393,394] name[394,397] .[397,398] name[398,402] ([402,403] )[403,404] )[404,405] ;[405,406] end=407
```

## parses: tree

```
Program[0,407] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,197]
    id: Identifier[23,29] name="wiggle"
    params[0]: Identifier[30,36] name="series"
    params[1]: Identifier[38,43] name="order"
    body: BlockStatement[45,197]
      body[0]: VariableDeclaration[48,64] kind="var"
        declarations[0]: VariableDeclarator[52,53]
          id: Identifier[52,53] name="n"
        declarations[1]: VariableDeclarator[55,56]
          id: Identifier[55,56] name="m"
        declarations[2]: VariableDeclarator[58,63]
          id: Identifier[58,63] name="first"
      body[1]: IfStatement[66,157]
        test: LogicalExpression[70,146] operator="||"
          left: UnaryExpression[70,96] prefix operator="!"
            argument: BinaryExpression[72,95] operator=">"
              left: AssignmentExpression[73,90] operator="="
                left: Identifier[73,74] name="n"
                right: MemberExpression[77,90]
                  object: Identifier[77,83] name="series"
                  property: Identifier[84,90] name="length"
              right: Literal[94,95] value=0 raw="0"
          right: UnaryExpression[100,146] prefix operator="!"
            argument: BinaryExpression[102,145] operator=">"
              left: AssignmentExpression[103,140] operator="="
                left: Identifier[103,104] name="m"
                right: MemberExpression[107,140]
                  object: AssignmentExpression[108,132] operator="="
                    left: Identifier[108,113] name="first"
                    right: MemberExpression[116,132] computed
                      object: Identifier[116,122] name="series"
                      property: MemberExpression[123,131] computed
                        object: Identifier[123,128] name="order"
                        property: Literal[129,130] value=0 raw="0"
                  property: Identifier[134,140] name="length"
              right: Literal[144,145] value=0 raw="0"
        consequent: ReturnStatement[150,157]
      body[2]: ExpressionStatement[159,174]
        expression: CallExpression[159,173]
          callee: MemberExpression[159,167]
            object: Identifier[159,162] name="log"
            property: Identifier[163,167] name="push"
          arguments[0]: Identifier[168,169] name="n"
          arguments[1]: Identifier[171,172] name="m"
      body[3]: ExpressionStatement[176,195]
        expression: CallExpression[176,194]
          callee: MemberExpression[176,184]
            object: Identifier[176,179] name="log"
            property: Identifier[180,184] name="push"
          arguments: MemberExpression[185,193] computed
            object: Identifier[185,190] name="first"
            property: Literal[191,192] value=0 raw="0"
  body[2]: FunctionDeclaration[198,303]
    id: Identifier[207,214] name="grouped"
    params[0]: Identifier[215,216] name="a"
    params[1]: Identifier[218,219] name="b"
    body: BlockStatement[221,303]
      body[0]: IfStatement[224,265]
        test: LogicalExpression[228,256] operator="||"
          left: UnaryExpression[228,239] prefix operator="!"
            argument: SequenceExpression[230,238]
              expressions[0]: Identifier[230,231] name="a"
              expressions[1]: BinaryExpression[233,238] operator=">"
                left: Identifier[233,234] name="b"
                right: Literal[237,238] value=0 raw="0"
          right: UnaryExpression[243,256] prefix operator="!"
            argument: LogicalExpression[245,255] operator="||"
              left: MemberExpression[245,248]
                object: Identifier[245,246] name="a"
                property: Identifier[247,248] name="c"
              right: MemberExpression[252,255]
                object: Identifier[252,253] name="a"
                property: Identifier[254,255] name="d"
        consequent: ReturnStatement[258,265]
      body[1]: ExpressionStatement[267,287]
        expression: CallExpression[267,286]
          callee: MemberExpression[267,275]
            object: Identifier[267,270] name="log"
            property: Identifier[271,275] name="push"
          arguments: Literal[276,285] value="grouped" raw="\"grouped\""
      body[2]: ExpressionStatement[289,301]
        expression: CallExpression[289,300]
          callee: MemberExpression[289,297]
            object: Identifier[289,292] name="log"
            property: Identifier[293,297] name="push"
          arguments: Identifier[298,299] name="b"
  body[3]: ExpressionStatement[304,326]
    expression: CallExpression[304,325]
      callee: Identifier[304,310] name="wiggle"
      arguments[0]: ArrayExpression[311,319]
        elements: ArrayExpression[312,318]
          elements[0]: Literal[313,314] value=7 raw="7"
          elements[1]: Literal[316,317] value=8 raw="8"
      arguments[1]: ArrayExpression[321,324]
        elements: Literal[322,323] value=0 raw="0"
  body[4]: ExpressionStatement[327,343]
    expression: CallExpression[327,342]
      callee: Identifier[327,333] name="wiggle"
      arguments[0]: ArrayExpression[334,336]
      arguments[1]: ArrayExpression[338,341]
        elements: Literal[339,340] value=0 raw="0"
  body[5]: ExpressionStatement[344,365]
    expression: CallExpression[344,364]
      callee: Identifier[344,351] name="grouped"
      arguments[0]: ObjectExpression[352,360]
        properties: Property[354,358] kind="init"
          key: Identifier[354,355] name="c"
          value: Literal[357,358] value=1 raw="1"
      arguments[1]: Literal[362,363] value=2 raw="2"
  body[6]: ExpressionStatement[366,381]
    expression: CallExpression[366,380]
      callee: Identifier[366,373] name="grouped"
      arguments[0]: ObjectExpression[374,376]
      arguments[1]: Literal[378,379] value=2 raw="2"
  body[7]: ExpressionStatement[382,406]
    expression: CallExpression[382,405]
      callee: MemberExpression[382,393]
        object: Identifier[382,389] name="console"
        property: Identifier[390,393] name="log"
      arguments: CallExpression[394,404]
        callee: MemberExpression[394,402]
          object: Identifier[394,397] name="log"
          property: Identifier[398,402] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function wiggle(series,order){var n,m,first;if(!((n=series.length)>0)||!((m=(first=series[order[0]]).length)>0))return;log.push(n,m);log.push(first[0])}function grouped(a,b){if(!(a,b>0)||!(a.c||a.d))return;log.push("grouped");log.push(b)}wiggle([[7,8]],[0]);wiggle([],[0]);grouped({c:1},2);grouped({},2);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function wiggle(series,order){var n,m,first;if((n=series.length)>0&&(m=(first=series[order[0]]).length)>0)log.push(n,m),log.push(first[0])}function grouped(a,b){if(!(!(a,b>0)||!a.c&&!a.d))log.push("grouped"),log.push(b)}wiggle([[7,8]],[0]),wiggle([],[0]),grouped({c:1},2),grouped({},2),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function wiggle(series,order){var n,m,first;if((n=series.length)>0&&(m=(first=series[order[0]]).length)>0)log.push(n,m),log.push(first[0])}function grouped(a,b){if(!(!(a,b>0)||!a.c&&!a.d))log.push(`grouped`),log.push(b)}wiggle([[7,8]],[0]),wiggle([],[0]),grouped({c:1},2),grouped({},2),console.log(log.join());
```
