## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] ?[7,8] name[9,10] :[11,12] name[13,14] ;[14,15] name[16,17] ([17,18] ([18,19] name[19,20] ,[20,21] name[22,23] )[23,24] )[24,25] ;[25,26] [[27,28] ([28,29] name[29,30] ,[30,31] name[32,33] )[33,34] ][34,35] ;[35,36] ([37,38] {[38,39] name[40,41] :[41,42] ([43,44] name[44,45] ,[45,46] name[47,48] )[48,49] }[50,51] )[51,52] ;[52,53] name[54,55] [[55,56] ([56,57] name[57,58] ,[58,59] name[60,61] )[61,62] ][62,63] ;[63,64] ([65,66] name[66,67] ,[67,68] name[69,70] )[70,71] .[71,72] name[72,73] ;[73,74] void[75,79] ([80,81] name[81,82] ,[82,83] name[84,85] )[85,86] ;[86,87] name[88,89] =[90,91] ([92,93] num[93,94] ,[94,95] num[96,97] )[97,98] ;[98,99] var[100,103] name[104,105] =[106,107] ([108,109] num[109,110] ,[110,111] num[112,113] )[113,114] ;[114,115] for[116,119] ([120,121] name[121,122] ,[122,123] name[124,125] ;[125,126] name[127,128] ,[128,129] name[130,131] ;[131,132] name[133,134] ,[134,135] name[136,137] )[137,138] ;[138,139] for[140,143] ([144,145] name[145,146] name[147,149] ([150,151] name[151,152] ,[152,153] name[154,155] )[155,156] )[156,157] ;[157,158] for[159,162] ([163,164] name[164,165] in[166,168] name[169,170] ,[170,171] name[172,173] )[173,174] ;[174,175] ([176,177] name[177,178] ,[178,179] name[180,181] )[181,182] ;[182,183] end=183
```

## parses: tree

```
Program[0,183] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: ConditionalExpression[0,14]
      test: SequenceExpression[1,5]
        expressions[0]: Identifier[1,2] name="a"
        expressions[1]: Identifier[4,5] name="b"
      consequent: Identifier[9,10] name="c"
      alternate: Identifier[13,14] name="d"
  body[1]: ExpressionStatement[16,26]
    expression: CallExpression[16,25]
      callee: Identifier[16,17] name="f"
      arguments: SequenceExpression[19,23]
        expressions[0]: Identifier[19,20] name="a"
        expressions[1]: Identifier[22,23] name="b"
  body[2]: ExpressionStatement[27,36]
    expression: ArrayExpression[27,35]
      elements: SequenceExpression[29,33]
        expressions[0]: Identifier[29,30] name="a"
        expressions[1]: Identifier[32,33] name="b"
  body[3]: ExpressionStatement[37,53]
    expression: ObjectExpression[38,51]
      properties: Property[40,49] kind="init"
        key: Identifier[40,41] name="a"
        value: SequenceExpression[44,48]
          expressions[0]: Identifier[44,45] name="a"
          expressions[1]: Identifier[47,48] name="b"
  body[4]: ExpressionStatement[54,64]
    expression: MemberExpression[54,63] computed
      object: Identifier[54,55] name="a"
      property: SequenceExpression[57,61]
        expressions[0]: Identifier[57,58] name="b"
        expressions[1]: Identifier[60,61] name="c"
  body[5]: ExpressionStatement[65,74]
    expression: MemberExpression[65,73]
      object: SequenceExpression[66,70]
        expressions[0]: Identifier[66,67] name="a"
        expressions[1]: Identifier[69,70] name="b"
      property: Identifier[72,73] name="c"
  body[6]: ExpressionStatement[75,87]
    expression: UnaryExpression[75,86] prefix operator="void"
      argument: SequenceExpression[81,85]
        expressions[0]: Identifier[81,82] name="a"
        expressions[1]: Identifier[84,85] name="b"
  body[7]: ExpressionStatement[88,99]
    expression: AssignmentExpression[88,98] operator="="
      left: Identifier[88,89] name="x"
      right: SequenceExpression[93,97]
        expressions[0]: Literal[93,94] value=1 raw="1"
        expressions[1]: Literal[96,97] value=2 raw="2"
  body[8]: VariableDeclaration[100,115] kind="var"
    declarations: VariableDeclarator[104,114]
      id: Identifier[104,105] name="v"
      init: SequenceExpression[109,113]
        expressions[0]: Literal[109,110] value=1 raw="1"
        expressions[1]: Literal[112,113] value=2 raw="2"
  body[9]: ForStatement[116,139]
    init: SequenceExpression[121,125]
      expressions[0]: Identifier[121,122] name="a"
      expressions[1]: Identifier[124,125] name="b"
    test: SequenceExpression[127,131]
      expressions[0]: Identifier[127,128] name="c"
      expressions[1]: Identifier[130,131] name="d"
    update: SequenceExpression[133,137]
      expressions[0]: Identifier[133,134] name="e"
      expressions[1]: Identifier[136,137] name="f"
    body: EmptyStatement[138,139]
  body[10]: ForOfStatement[140,158]
    left: Identifier[145,146] name="x"
    right: SequenceExpression[151,155]
      expressions[0]: Identifier[151,152] name="a"
      expressions[1]: Identifier[154,155] name="b"
    body: EmptyStatement[157,158]
  body[11]: ForInStatement[159,175]
    left: Identifier[164,165] name="x"
    right: SequenceExpression[169,173]
      expressions[0]: Identifier[169,170] name="a"
      expressions[1]: Identifier[172,173] name="b"
    body: EmptyStatement[174,175]
  body[12]: ExpressionStatement[176,183]
    expression: SequenceExpression[177,181]
      expressions[0]: Identifier[177,178] name="a"
      expressions[1]: Identifier[180,181] name="b"
```

## prints {"mode":"beautify"}: code

```
(a, b) ? c : d;
f((a, b));
[(a, b)];
({ a: (a, b) });
a[b, c];
(a, b).c;
void (a, b);
x = (1, 2);
var v = (1, 2);
for (a, b; c, d; e, f) ;
for (x of (a, b)) ;
for (x in a, b) ;
a, b;
```

## prints {"mode":"minify"}: code

```
(a,b)?c:d;f((a,b));[(a,b)];({a:(a,b)});a[b,c];(a,b).c;void(a,b);x=(1,2);var v=(1,2);for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a,b?c:d,f((a,b)),a,b,a,b,a[b,c],(a,b).c,a,b,x=2;var v=2;for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a,b?c:d,f((a,b)),a,b,a,b,a[b,c],(a,b).c,a,b,x=2;var v=2;for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a,b?c:d,f((a,b)),a,b,a,b,a[b,c],(a,b).c,a,b,x=2;var v=2;for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a,b?c:d,f((a,b)),a,b,a,b,a[b,c],(a,b).c,a,b,x=2
var v=2
for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a,b?c:d,f((a,b)),a,b,a,b,a[b,c],(a,b).c,a,b,x=2;var v=2;for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a,b?c:d,f((a,b)),a,b,a,b,a[b,c],(a,b).c,a,b,x=2;var v=2;for(a,b;c,d;e,f);for(x of(a,b));for(x in a,b);a,b;
```

## prints {"mode":"copy"}: code

```
(a, b) ? c : d; f((a, b)); [(a, b)]; ({ a: (a, b) }); a[(b, c)]; (a, b).c; void (a, b); x = (1, 2); var v = (1, 2); for (a, b; c, d; e, f); for (x of (a, b)); for (x in a, b); (a, b);
```
