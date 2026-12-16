## tokenizes: tokens

```
comment[0,72|2,72|0,2]// name[73,74] ?[75,76] ([77,78] name[78,79] )[79,80] :[81,82] name[83,84] =>[85,87] {[88,89] name[90,93] name[94,95] ;[95,96] }[97,98] ;[98,99] name[100,101] ?[102,103] name[104,109] ([109,110] name[110,111] )[111,112] :[113,114] name[115,116] =>[117,119] {[120,121] name[122,125] name[126,127] ;[127,128] }[129,130] ;[130,131] name[132,133] ?[134,135] ([136,137] name[137,138] =[139,140] num[141,142] )[142,143] :[144,145] name[146,147] =>[148,150] {[151,152] string[153,165|154,164]="use strict" ;[165,166] }[167,168] ;[168,169] comment[170,227|172,227|170,172]// name[228,229] ?[230,231] ([232,233] [[233,234] ([234,235] name[235,236] )[236,237] ][237,238] )[238,239] :[240,241] name[242,243] =>[244,246] name[247,248] ;[248,249] name[250,251] ?[252,253] name[254,255] ?[256,257] ([258,259] [[259,260] ([260,261] name[261,262] )[262,263] ][263,264] )[264,265] :[266,267] name[268,269] =>[270,272] name[273,274] :[275,276] name[277,278] ;[278,279] name[280,281] ?[282,283] name[284,285] ?[286,287] name[288,293] ([293,294] num[294,295] )[295,296] :[297,298] name[299,300] =>[301,303] {[304,305] string[306,318|307,317]="use strict" ;[318,319] }[320,321] :[322,323] name[324,325] ;[325,326] name[327,328] ?[329,330] name[331,332] ?[333,334] name[335,340] ([340,341] name[341,342] ,[342,343] name[344,345] ,[345,346] num[347,348] )[348,349] :[350,351] name[352,353] =>[354,356] name[357,358] :[359,360] name[361,362] ;[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: ExpressionStatement[73,99]
    expression: ConditionalExpression[73,98]
      test: Identifier[73,74] name="a"
      consequent: Identifier[78,79] name="x"
      alternate: ArrowFunctionExpression[83,98]
        params: Identifier[83,84] name="c"
        body: BlockStatement[88,98]
          body: VariableDeclaration[90,96] kind="let"
            declarations: VariableDeclarator[94,95]
              id: Identifier[94,95] name="x"
  body[1]: ExpressionStatement[100,131]
    expression: ConditionalExpression[100,130]
      test: Identifier[100,101] name="a"
      consequent: CallExpression[104,112]
        callee: Identifier[104,109] name="async"
        arguments: Identifier[110,111] name="x"
      alternate: ArrowFunctionExpression[115,130]
        params: Identifier[115,116] name="c"
        body: BlockStatement[120,130]
          body: VariableDeclaration[122,128] kind="let"
            declarations: VariableDeclarator[126,127]
              id: Identifier[126,127] name="x"
  body[2]: ExpressionStatement[132,169]
    expression: ConditionalExpression[132,168]
      test: Identifier[132,133] name="a"
      consequent: AssignmentExpression[137,142] operator="="
        left: Identifier[137,138] name="x"
        right: Literal[141,142] value=1 raw="1"
      alternate: ArrowFunctionExpression[146,168]
        params: Identifier[146,147] name="c"
        body: BlockStatement[151,168]
          body: ExpressionStatement[153,166] directive="use strict"
            expression: Literal[153,165] value="use strict" raw="\"use strict\""
  body[3]: ExpressionStatement[228,249]
    expression: ConditionalExpression[228,248]
      test: Identifier[228,229] name="a"
      consequent: ArrayExpression[233,238]
        elements: Identifier[235,236] name="x"
      alternate: ArrowFunctionExpression[242,248] expression
        params: Identifier[242,243] name="c"
        body: Identifier[247,248] name="d"
  body[4]: ExpressionStatement[250,279]
    expression: ConditionalExpression[250,278]
      test: Identifier[250,251] name="a"
      consequent: ConditionalExpression[254,274]
        test: Identifier[254,255] name="b"
        consequent: ArrayExpression[259,264]
          elements: Identifier[261,262] name="x"
        alternate: ArrowFunctionExpression[268,274] expression
          params: Identifier[268,269] name="c"
          body: Identifier[273,274] name="d"
      alternate: Identifier[277,278] name="e"
  body[5]: ExpressionStatement[280,326]
    expression: ConditionalExpression[280,325]
      test: Identifier[280,281] name="a"
      consequent: ConditionalExpression[284,321]
        test: Identifier[284,285] name="b"
        consequent: CallExpression[288,296]
          callee: Identifier[288,293] name="async"
          arguments: Literal[294,295] value=1 raw="1"
        alternate: ArrowFunctionExpression[299,321]
          params: Identifier[299,300] name="c"
          body: BlockStatement[304,321]
            body: ExpressionStatement[306,319] directive="use strict"
              expression: Literal[306,318] value="use strict" raw="\"use strict\""
      alternate: Identifier[324,325] name="e"
  body[6]: ExpressionStatement[327,363]
    expression: ConditionalExpression[327,362]
      test: Identifier[327,328] name="a"
      consequent: ConditionalExpression[331,358]
        test: Identifier[331,332] name="b"
        consequent: CallExpression[335,349]
          callee: Identifier[335,340] name="async"
          arguments[0]: Identifier[341,342] name="x"
          arguments[1]: Identifier[344,345] name="x"
          arguments[2]: Literal[347,348] value=1 raw="1"
        alternate: ArrowFunctionExpression[352,358] expression
          params: Identifier[352,353] name="c"
          body: Identifier[357,358] name="d"
      alternate: Identifier[361,362] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? x : (c) => {
  let x;
};
a ? async(x) : (c) => {
  let x;
};
a ? x = 1 : (c) => {
  "use strict";
};
a ? [x] : (c) => d;
a ? b ? [x] : (c) => d : e;
a ? b ? async(1) : (c) => {
  "use strict";
} : e;
a ? b ? async(x, x, 1) : (c) => d : e;
```

## prints {"mode":"minify"}: code

```
a?x:c=>{let x};a?async(x):c=>{let x};a?x=1:c=>{"use strict"};a?[x]:c=>d;a?b?[x]:c=>d:e;a?b?async(1):c=>{"use strict"}:e;a?b?async(x,x,1):c=>d:e;
```

## prints {"mode":"copy"}: code

```
// Not followed by `:`, so these errors are discarded when parsing again
a ? (x) : c => { let x; };
a ? async(x) : c => { let x; };
a ? (x = 1) : c => { "use strict"; };
// Invalid parameters, so these are never arrow functions
a ? ([(x)]) : c => d;
a ? b ? ([(x)]) : c => d : e;
a ? b ? async(1) : c => { "use strict"; } : e;
a ? b ? async(x, x, 1) : c => d : e;

```
