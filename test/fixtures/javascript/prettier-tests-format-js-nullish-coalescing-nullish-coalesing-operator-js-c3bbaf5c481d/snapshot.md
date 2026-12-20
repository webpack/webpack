## tokenizes: tokens

```
name[0,3] .[3,4] name[4,7] ??[8,10] string[11,20|12,19]="default" ;[20,21] const[23,28] name[29,30] =[31,32] ([33,34] name[34,37] ,[37,38] name[39,42] =[43,44] name[45,48] ??[49,51] name[52,55] )[55,56] =>[57,59] {[60,61] }[61,62] ;[62,63] name[65,68] ?[69,70] name[71,74] ??[75,77] name[78,81] :[82,83] name[84,87] ;[87,88] name[90,93] ??[94,96] ([97,98] name[98,101] ??[102,104] name[105,108] )[108,109] ;[109,110] ([111,112] name[112,115] ??[116,118] name[119,122] )[122,123] ??[124,126] name[127,130] ;[130,131] comment[133,176|135,176|133,135]// comment[177,211|179,211|177,179]// ([212,213] name[213,216] ??[217,219] name[220,223] )[223,224] ||[225,227] name[228,231] ;[231,232] name[233,236] ??[237,239] ([240,241] name[241,244] ||[245,247] name[248,251] )[251,252] ;[252,253] ([255,256] name[256,259] ??[260,262] name[263,266] )[266,267] &&[268,270] name[271,274] ;[274,275] name[276,279] ??[280,282] ([283,284] name[284,287] &&[288,290] name[291,294] )[294,295] ;[295,296] ([298,299] name[299,302] ||[303,305] name[306,309] )[309,310] ??[311,313] name[314,317] ;[317,318] name[319,322] ||[323,325] ([326,327] name[327,330] ??[331,333] name[334,337] )[337,338] ;[338,339] ([341,342] name[342,345] &&[346,348] name[349,352] )[352,353] ??[354,356] name[357,360] ;[360,361] name[362,365] &&[366,368] ([369,370] name[370,373] ??[374,376] name[377,380] )[380,381] ;[381,382] name[384,387] ??[388,390] name[391,394] ?[395,396] name[397,398] :[399,400] name[401,402] ;[402,403] name[404,405] ?[406,407] name[408,411] ??[412,414] name[415,418] :[419,420] name[421,422] ;[422,423] name[424,425] ?[426,427] name[428,429] :[430,431] name[432,435] ??[436,438] name[439,442] ;[442,443] end=444
```

## parses: tree

```
Program[0,444] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: LogicalExpression[0,20] operator="??"
      left: MemberExpression[0,7]
        object: Identifier[0,3] name="obj"
        property: Identifier[4,7] name="foo"
      right: Literal[11,20] value="default" raw="\"default\""
  body[1]: VariableDeclaration[23,63] kind="const"
    declarations: VariableDeclarator[29,62]
      id: Identifier[29,30] name="x"
      init: ArrowFunctionExpression[33,62]
        params[0]: Identifier[34,37] name="foo"
        params[1]: AssignmentPattern[39,55]
          left: Identifier[39,42] name="bar"
          right: LogicalExpression[45,55] operator="??"
            left: Identifier[45,48] name="foo"
            right: Identifier[52,55] name="bar"
        body: BlockStatement[60,62]
  body[2]: ExpressionStatement[65,88]
    expression: ConditionalExpression[65,87]
      test: Identifier[65,68] name="foo"
      consequent: LogicalExpression[71,81] operator="??"
        left: Identifier[71,74] name="bar"
        right: Identifier[78,81] name="foo"
      alternate: Identifier[84,87] name="baz"
  body[3]: ExpressionStatement[90,110]
    expression: LogicalExpression[90,109] operator="??"
      left: Identifier[90,93] name="foo"
      right: LogicalExpression[98,108] operator="??"
        left: Identifier[98,101] name="bar"
        right: Identifier[105,108] name="baz"
  body[4]: ExpressionStatement[111,131]
    expression: LogicalExpression[111,130] operator="??"
      left: LogicalExpression[112,122] operator="??"
        left: Identifier[112,115] name="foo"
        right: Identifier[119,122] name="bar"
      right: Identifier[127,130] name="baz"
  body[5]: ExpressionStatement[212,232]
    expression: LogicalExpression[212,231] operator="||"
      left: LogicalExpression[213,223] operator="??"
        left: Identifier[213,216] name="foo"
        right: Identifier[220,223] name="baz"
      right: Identifier[228,231] name="baz"
  body[6]: ExpressionStatement[233,253]
    expression: LogicalExpression[233,252] operator="??"
      left: Identifier[233,236] name="foo"
      right: LogicalExpression[241,251] operator="||"
        left: Identifier[241,244] name="baz"
        right: Identifier[248,251] name="baz"
  body[7]: ExpressionStatement[255,275]
    expression: LogicalExpression[255,274] operator="&&"
      left: LogicalExpression[256,266] operator="??"
        left: Identifier[256,259] name="foo"
        right: Identifier[263,266] name="baz"
      right: Identifier[271,274] name="baz"
  body[8]: ExpressionStatement[276,296]
    expression: LogicalExpression[276,295] operator="??"
      left: Identifier[276,279] name="foo"
      right: LogicalExpression[284,294] operator="&&"
        left: Identifier[284,287] name="baz"
        right: Identifier[291,294] name="baz"
  body[9]: ExpressionStatement[298,318]
    expression: LogicalExpression[298,317] operator="??"
      left: LogicalExpression[299,309] operator="||"
        left: Identifier[299,302] name="foo"
        right: Identifier[306,309] name="baz"
      right: Identifier[314,317] name="baz"
  body[10]: ExpressionStatement[319,339]
    expression: LogicalExpression[319,338] operator="||"
      left: Identifier[319,322] name="foo"
      right: LogicalExpression[327,337] operator="??"
        left: Identifier[327,330] name="baz"
        right: Identifier[334,337] name="baz"
  body[11]: ExpressionStatement[341,361]
    expression: LogicalExpression[341,360] operator="??"
      left: LogicalExpression[342,352] operator="&&"
        left: Identifier[342,345] name="foo"
        right: Identifier[349,352] name="baz"
      right: Identifier[357,360] name="baz"
  body[12]: ExpressionStatement[362,382]
    expression: LogicalExpression[362,381] operator="&&"
      left: Identifier[362,365] name="foo"
      right: LogicalExpression[370,380] operator="??"
        left: Identifier[370,373] name="baz"
        right: Identifier[377,380] name="baz"
  body[13]: ExpressionStatement[384,403]
    expression: ConditionalExpression[384,402]
      test: LogicalExpression[384,394] operator="??"
        left: Identifier[384,387] name="foo"
        right: Identifier[391,394] name="bar"
      consequent: Identifier[397,398] name="a"
      alternate: Identifier[401,402] name="b"
  body[14]: ExpressionStatement[404,423]
    expression: ConditionalExpression[404,422]
      test: Identifier[404,405] name="a"
      consequent: LogicalExpression[408,418] operator="??"
        left: Identifier[408,411] name="foo"
        right: Identifier[415,418] name="bar"
      alternate: Identifier[421,422] name="b"
  body[15]: ExpressionStatement[424,443]
    expression: ConditionalExpression[424,442]
      test: Identifier[424,425] name="a"
      consequent: Identifier[428,429] name="b"
      alternate: LogicalExpression[432,442] operator="??"
        left: Identifier[432,435] name="foo"
        right: Identifier[439,442] name="bar"
```

## prints {"mode":"beautify"}: code

```
obj.foo ?? "default";

const x = (foo, bar = foo ?? bar) => {};

foo ? bar ?? foo : baz;

foo ?? (bar ?? baz);
foo ?? bar ?? baz;
(foo ?? baz) || baz;
foo ?? (baz || baz);

(foo ?? baz) && baz;
foo ?? (baz && baz);

(foo || baz) ?? baz;
foo || (baz ?? baz);

(foo && baz) ?? baz;
foo && (baz ?? baz);

foo ?? bar ? a : b;
a ? foo ?? bar : b;
a ? b : foo ?? bar;
```

## prints {"mode":"minify"}: code

```
obj.foo??"default";const x=(foo,bar=foo??bar)=>{};foo?bar??foo:baz;foo??(bar??baz);foo??bar??baz;(foo??baz)||baz;foo??(baz||baz);(foo??baz)&&baz;foo??(baz&&baz);(foo||baz)??baz;foo||(baz??baz);(foo&&baz)??baz;foo&&(baz??baz);foo??bar?a:b;a?foo??bar:b;a?b:foo??bar;
```

## prints {"mode":"copy"}: code

```
obj.foo ?? "default";

const x = (foo, bar = foo ?? bar) => {};

foo ? bar ?? foo : baz;

foo ?? (bar ?? baz);
(foo ?? bar) ?? baz;

// Mixing ?? and (&& or ||) requires parens
// It's a syntax error without it.
(foo ?? baz) || baz;
foo ?? (baz || baz);

(foo ?? baz) && baz;
foo ?? (baz && baz);

(foo || baz) ?? baz;
foo || (baz ?? baz);

(foo && baz) ?? baz;
foo && (baz ?? baz);

foo ?? bar ? a : b;
a ? foo ?? bar : b;
a ? b : foo ?? bar;

```
