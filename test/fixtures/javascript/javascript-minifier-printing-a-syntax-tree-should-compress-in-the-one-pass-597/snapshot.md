## tokenizes: tokens

```
name[0,1] =[1,2] null[2,6] ??[6,8] name[8,9] ;[9,10] ([10,11] null[11,15] ??[15,17] name[17,18] )[18,19] ([19,20] )[20,21] ;[21,22] ([22,23] null[23,27] ??[27,29] name[29,30] .[30,31] name[31,32] )[32,33] ([33,34] )[34,35] ;[35,36] ([36,37] num[37,38] &&[38,40] name[40,41] )[41,42] ([42,43] )[43,44] ;[44,45] ([45,46] num[46,47] ||[47,49] name[49,50] .[50,51] name[51,52] )[52,53] `[53,54] template[54,54] `[54,55] ;[55,56] ([56,57] null[57,61] ??[61,63] name[63,67] )[67,68] ([68,69] string[69,72|70,71]="x" )[72,73] ;[73,74] typeof[74,80] ([80,81] null[81,85] ??[85,87] name[87,88] )[88,89] ;[89,90] ([90,91] num[91,92] ||[92,94] name[94,95] )[95,96] `[96,97] template[97,97] `[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[2,9] operator="??"
        left: Literal[2,6] raw="null"
        right: Identifier[8,9] name="y"
  body[1]: ExpressionStatement[10,22]
    expression: CallExpression[10,21]
      callee: LogicalExpression[11,18] operator="??"
        left: Literal[11,15] raw="null"
        right: Identifier[17,18] name="f"
  body[2]: ExpressionStatement[22,36]
    expression: CallExpression[22,35]
      callee: LogicalExpression[23,32] operator="??"
        left: Literal[23,27] raw="null"
        right: MemberExpression[29,32]
          object: Identifier[29,30] name="x"
          property: Identifier[31,32] name="y"
  body[3]: ExpressionStatement[36,45]
    expression: CallExpression[36,44]
      callee: LogicalExpression[37,41] operator="&&"
        left: Literal[37,38] value=1 raw="1"
        right: Identifier[40,41] name="f"
  body[4]: ExpressionStatement[45,56]
    expression: TaggedTemplateExpression[45,55]
      tag: LogicalExpression[46,52] operator="||"
        left: Literal[46,47] value=0 raw="0"
        right: MemberExpression[49,52]
          object: Identifier[49,50] name="x"
          property: Identifier[51,52] name="y"
      quasi: TemplateLiteral[53,55]
        quasis: TemplateElement[54,54] value={"raw":"","cooked":""} tail
  body[5]: ExpressionStatement[56,74]
    expression: CallExpression[56,73]
      callee: LogicalExpression[57,67] operator="??"
        left: Literal[57,61] raw="null"
        right: Identifier[63,67] name="eval"
      arguments: Literal[69,72] value="x" raw="\"x\""
  body[6]: ExpressionStatement[74,90]
    expression: UnaryExpression[74,89] prefix operator="typeof"
      argument: LogicalExpression[81,88] operator="??"
        left: Literal[81,85] raw="null"
        right: Identifier[87,88] name="q"
  body[7]: ExpressionStatement[90,98]
    expression: TaggedTemplateExpression[90,98]
      tag: LogicalExpression[91,95] operator="||"
        left: Literal[91,92] value=0 raw="0"
        right: Identifier[94,95] name="g"
      quasi: TemplateLiteral[96,98]
        quasis: TemplateElement[97,97] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
x = null ?? y;
(null ?? f)();
(null ?? x.y)();
(1 && f)();
(0 || x.y)``;
(null ?? eval)("x");
typeof (null ?? q);
(0 || g)``;
```

## prints {"mode":"minify"}: code

```
x=null??y;(null??f)();(null??x.y)();(1&&f)();(0||x.y)``;(null??eval)("x");typeof(null??q);(0||g)``;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=y,f(),(0,x.y)(),f(),(0,x.y)``,(0,eval)("x"),q,g``;
```

## prints {"mode":"copy"}: code

```
x=null??y;(null??f)();(null??x.y)();(1&&f)();(0||x.y)``;(null??eval)("x");typeof(null??q);(0||g)``
```
