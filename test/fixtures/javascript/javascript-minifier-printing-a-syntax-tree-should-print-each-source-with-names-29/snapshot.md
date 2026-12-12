## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] ;[6,7] name[8,9] =[10,11] ([12,13] num[13,14] ,[14,15] num[16,17] )[17,18] ;[18,19] name[20,21] ([21,22] ([22,23] name[23,24] ,[24,25] name[26,27] )[27,28] )[28,29] ;[29,30] [[31,32] ([32,33] name[33,34] ,[34,35] name[36,37] )[37,38] ][38,39] ;[39,40] ([41,42] {[42,43] name[43,44] :[44,45] ([46,47] name[47,48] ,[48,49] name[50,51] )[51,52] }[52,53] )[53,54] ;[54,55] name[56,57] [[57,58] ([58,59] name[59,60] ,[60,61] name[62,63] )[63,64] ][64,65] ;[65,66] ([67,68] name[68,69] ,[69,70] name[71,72] )[72,73] .[73,74] name[74,75] ;[75,76] void[77,81] ([82,83] name[83,84] ,[84,85] name[86,87] )[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: SequenceExpression[1,5]
      expressions[0]: Identifier[1,2] name="a"
      expressions[1]: Identifier[4,5] name="b"
  body[1]: ExpressionStatement[8,19]
    expression: AssignmentExpression[8,18] operator="="
      left: Identifier[8,9] name="x"
      right: SequenceExpression[13,17]
        expressions[0]: Literal[13,14] value=1 raw="1"
        expressions[1]: Literal[16,17] value=2 raw="2"
  body[2]: ExpressionStatement[20,30]
    expression: CallExpression[20,29]
      callee: Identifier[20,21] name="f"
      arguments: SequenceExpression[23,27]
        expressions[0]: Identifier[23,24] name="a"
        expressions[1]: Identifier[26,27] name="b"
  body[3]: ExpressionStatement[31,40]
    expression: ArrayExpression[31,39]
      elements: SequenceExpression[33,37]
        expressions[0]: Identifier[33,34] name="a"
        expressions[1]: Identifier[36,37] name="b"
  body[4]: ExpressionStatement[41,55]
    expression: ObjectExpression[42,53]
      properties: Property[43,52] kind="init"
        key: Identifier[43,44] name="a"
        value: SequenceExpression[47,51]
          expressions[0]: Identifier[47,48] name="b"
          expressions[1]: Identifier[50,51] name="c"
  body[5]: ExpressionStatement[56,66]
    expression: MemberExpression[56,65] computed
      object: Identifier[56,57] name="a"
      property: SequenceExpression[59,63]
        expressions[0]: Identifier[59,60] name="b"
        expressions[1]: Identifier[62,63] name="c"
  body[6]: ExpressionStatement[67,76]
    expression: MemberExpression[67,75]
      object: SequenceExpression[68,72]
        expressions[0]: Identifier[68,69] name="a"
        expressions[1]: Identifier[71,72] name="b"
      property: Identifier[74,75] name="c"
  body[7]: ExpressionStatement[77,88]
    expression: UnaryExpression[77,88] prefix operator="void"
      argument: SequenceExpression[83,87]
        expressions[0]: Identifier[83,84] name="a"
        expressions[1]: Identifier[86,87] name="b"
```

## prints {"mode":"beautify"}: code

```
a, b;
x = (1, 2);
f((a, b));
[(a, b)];
({ a: (b, c) });
a[b, c];
(a, b).c;
void (a, b);
```

## prints {"mode":"minify"}: code

```
a,b;x=(1,2);f((a,b));[(a,b)];({a:(b,c)});a[b,c];(a,b).c;void(a,b);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a,b,x=2,f((a,b)),a,b,b,c,a[b,c],(a,b).c,a,b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a,b,x=2,f((a,b)),a,b,b,c,a[b,c],(a,b).c,a,b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a,b,x=2,f((a,b)),a,b,b,c,a[b,c],(a,b).c,a,b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a,b,x=2,f((a,b)),a,b,b,c,a[b,c],(a,b).c,a,b

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a,b,x=2,f((a,b)),a,b,b,c,a[b,c],(a,b).c,a,b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a,b,x=2,f((a,b)),a,b,b,c,a[b,c],(a,b).c,a,b;
```

## prints {"mode":"copy"}: code

```
(a, b); x = (1, 2); f((a, b)); [(a, b)]; ({a: (b, c)}); a[(b, c)]; (a, b).c; void (a, b)
```
