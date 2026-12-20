## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] :[10,11] name[12,13] ;[13,14] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] ?[22,23] name[24,25] :[26,27] name[28,29] ;[29,30] name[31,32] ??[33,35] ([36,37] name[37,38] ||[39,41] name[42,43] )[43,44] ;[44,45] ([46,47] name[47,48] ??[49,51] name[52,53] )[53,54] ||[55,57] name[58,59] ;[59,60] name[61,62] **[63,65] +/-[66,67] name[67,68] ;[68,69] ([70,71] +/-[71,72] name[72,73] )[73,74] **[75,77] name[78,79] ;[79,80] name[81,86] ([87,88] )[88,89] =>[90,92] {[93,94] name[95,100] ([101,102] name[102,103] ,[103,104] name[105,106] )[106,107] ;[107,108] ([109,110] name[110,115] name[116,117] )[117,118] **[119,121] num[122,123] }[124,125] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="a"
      right: ConditionalExpression[4,13]
        test: Identifier[4,5] name="b"
        consequent: Identifier[8,9] name="c"
        alternate: Identifier[12,13] name="d"
  body[1]: ExpressionStatement[15,30]
    expression: ConditionalExpression[15,29]
      test: SequenceExpression[16,20]
        expressions[0]: Identifier[16,17] name="a"
        expressions[1]: Identifier[19,20] name="b"
      consequent: Identifier[24,25] name="c"
      alternate: Identifier[28,29] name="d"
  body[2]: ExpressionStatement[31,45]
    expression: LogicalExpression[31,44] operator="??"
      left: Identifier[31,32] name="a"
      right: LogicalExpression[37,43] operator="||"
        left: Identifier[37,38] name="b"
        right: Identifier[42,43] name="c"
  body[3]: ExpressionStatement[46,60]
    expression: LogicalExpression[46,59] operator="||"
      left: LogicalExpression[47,53] operator="??"
        left: Identifier[47,48] name="a"
        right: Identifier[52,53] name="b"
      right: Identifier[58,59] name="c"
  body[4]: ExpressionStatement[61,69]
    expression: BinaryExpression[61,68] operator="**"
      left: Identifier[61,62] name="a"
      right: UnaryExpression[66,68] prefix operator="-"
        argument: Identifier[67,68] name="b"
  body[5]: ExpressionStatement[70,80]
    expression: BinaryExpression[70,79] operator="**"
      left: UnaryExpression[71,73] prefix operator="-"
        argument: Identifier[72,73] name="a"
      right: Identifier[78,79] name="b"
  body[6]: ExpressionStatement[81,125]
    expression: ArrowFunctionExpression[81,125] async
      body: BlockStatement[93,125]
        body[0]: ExpressionStatement[95,108]
          expression: AwaitExpression[95,107]
            argument: SequenceExpression[102,106]
              expressions[0]: Identifier[102,103] name="a"
              expressions[1]: Identifier[105,106] name="b"
        body[1]: ExpressionStatement[109,123]
          expression: BinaryExpression[109,123] operator="**"
            left: AwaitExpression[110,117]
              argument: Identifier[116,117] name="x"
            right: Literal[122,123] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a = b ? c : d;
(a, b) ? c : d;
a ?? (b || c);
(a ?? b) || c;
a ** -b;
(-a) ** b;
async () => {
  await (a, b);
  (await x) ** 2;
};
```

## prints {"mode":"minify"}: code

```
a=b?c:d;(a,b)?c:d;a??(b||c);(a??b)||c;a**-b;(-a)**b;async()=>{await(a,b);(await x)**2};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a=b?c:d,a,b?c:d,a??(b||c),(a??b)||c,a**-b,(-a)**b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a=b?c:d,a,b?c:d,a??(b||c),(a??b)||c,a**-b,(-a)**b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a=b?c:d,a,b?c:d,a??(b||c),(a??b)||c,a**-b,(-a)**b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a=b?c:d,a,b?c:d,a??(b||c),(a??b)||c,a**-b,(-a)**b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a=b?c:d,a,b?c:d,a??(b||c),(a??b)||c,a**-b,(-a)**b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a=b?c:d,a,b?c:d,a??(b||c),(a??b)||c,a**-b,(-a)**b;
```

## prints {"mode":"copy"}: code

```
a = b ? c : d; (a, b) ? c : d; a ?? (b || c); (a ?? b) || c; a ** -b; (-a) ** b; async () => { await (a, b); (await x) ** 2 }
```
