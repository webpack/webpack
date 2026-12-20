## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] }[12,13] )[13,14] ([14,15] name[15,16] ([16,17] )[17,18] ,[18,19] name[19,20] ([20,21] )[21,22] )[22,23] ;[23,24] name[24,25] ([25,26] )[26,27] ,[27,28] ([28,29] ([29,30] )[30,31] =>[31,33] {[33,34] }[34,35] )[35,36] ([36,37] ...[37,40] name[40,41] )[41,42] ,[42,43] name[43,44] ([44,45] )[45,46] ;[46,47] if[47,49] ([49,50] name[50,51] )[51,52] ([52,53] function[53,61] ([61,62] name[62,63] )[63,64] {[64,65] }[65,66] )[66,67] ([67,68] ...[68,71] name[71,72] )[72,73] ;[73,74] else[74,78] name[79,80] ([80,81] )[81,82] ;[82,83] name[83,84] =[84,85] ([85,86] function[86,94] ([94,95] )[95,96] {[96,97] }[97,98] )[98,99] ([99,100] name[100,101] ([101,102] )[102,103] )[103,104] ;[104,105] ([105,106] function[106,114] ([114,115] {[115,116] name[116,117] }[117,118] )[118,119] {[119,120] }[120,121] )[121,122] ([122,123] name[123,124] )[124,125] ;[125,126] ([126,127] function[127,135] ([135,136] name[136,137] =[137,138] name[138,139] ([139,140] )[140,141] )[141,142] {[142,143] }[143,144] )[144,145] ([145,146] name[146,147] )[147,148] ;[148,149] ([149,150] name[150,155] function[156,164] ([164,165] )[165,166] {[166,167] }[167,168] )[168,169] ([169,170] name[170,171] )[171,172] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: FunctionExpression[1,13]
        body: BlockStatement[11,13]
      arguments[0]: CallExpression[15,18]
        callee: Identifier[15,16] name="a"
      arguments[1]: CallExpression[19,22]
        callee: Identifier[19,20] name="b"
  body[1]: ExpressionStatement[24,47]
    expression: SequenceExpression[24,46]
      expressions[0]: CallExpression[24,27]
        callee: Identifier[24,25] name="x"
      expressions[1]: CallExpression[28,42]
        callee: ArrowFunctionExpression[29,35]
          body: BlockStatement[33,35]
        arguments: SpreadElement[37,41]
          argument: Identifier[40,41] name="a"
      expressions[2]: CallExpression[43,46]
        callee: Identifier[43,44] name="y"
  body[2]: IfStatement[47,83]
    test: Identifier[50,51] name="c"
    consequent: ExpressionStatement[52,74]
      expression: CallExpression[52,73]
        callee: FunctionExpression[53,66]
          params: Identifier[62,63] name="a"
          body: BlockStatement[64,66]
        arguments: SpreadElement[68,72]
          argument: Identifier[71,72] name="a"
    alternate: ExpressionStatement[79,83]
      expression: CallExpression[79,82]
        callee: Identifier[79,80] name="d"
  body[3]: ExpressionStatement[83,105]
    expression: AssignmentExpression[83,104] operator="="
      left: Identifier[83,84] name="z"
      right: CallExpression[85,104]
        callee: FunctionExpression[86,98]
          body: BlockStatement[96,98]
        arguments: CallExpression[100,103]
          callee: Identifier[100,101] name="a"
  body[4]: ExpressionStatement[105,126]
    expression: CallExpression[105,125]
      callee: FunctionExpression[106,121]
        params: ObjectPattern[115,118]
          properties: Property[116,117] shorthand kind="init"
            key: Identifier[116,117] name="a"
            value: Identifier[116,117] name="a"
        body: BlockStatement[119,121]
      arguments: Identifier[123,124] name="b"
  body[5]: ExpressionStatement[126,149]
    expression: CallExpression[126,148]
      callee: FunctionExpression[127,144]
        params: AssignmentPattern[136,141]
          left: Identifier[136,137] name="a"
          right: CallExpression[138,141]
            callee: Identifier[138,139] name="g"
        body: BlockStatement[142,144]
      arguments: Identifier[146,147] name="b"
  body[6]: ExpressionStatement[149,172]
    expression: CallExpression[149,172]
      callee: FunctionExpression[150,168] async
        body: BlockStatement[166,168]
      arguments: Identifier[170,171] name="b"
```

## prints {"mode":"beautify"}: code

```
(function () {})(a(), b());
x(), (() => {})(...a), y();
if (c) (function (a) {})(...a); else d();
z = function () {}(a());
(function ({ a }) {})(b);
(function (a = g()) {})(b);
(async function () {})(b);
```

## prints {"mode":"minify"}: code

```
(function(){})(a(),b());x(),(()=>{})(...a),y();if(c)(function(a){})(...a);else d();z=function(){}(a());(function({a}){})(b);(function(a=g()){})(b);(async function(){})(b);
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
a(),b(),x(),[...a],y(),c?[...a]:d(),z=void a(),function({a:n}){}(b),function(n=g()){}(b),b;
```

## prints {"mode":"copy"}: code

```
(function(){})(a(),b());x(),(()=>{})(...a),y();if(c)(function(a){})(...a);else d();z=(function(){})(a());(function({a}){})(b);(function(a=g()){})(b);(async function(){})(b)
```
