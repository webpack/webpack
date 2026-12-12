## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] name[3,4] ,[4,5] null[6,10] )[10,11] ||[12,14] num[15,16] ,[16,17] ([18,19] name[19,20] ,[20,21] num[22,23] )[23,24] &&[25,27] name[28,29] ([29,30] )[30,31] ,[31,32] ([33,34] name[34,35] ,[35,36] null[37,41] )[41,42] ??[43,45] num[46,47] ,[47,48] ([49,50] ([50,51] name[51,52] ,[52,53] name[54,55] .[55,56] name[56,57] ,[57,58] null[59,63] )[63,64] ??[65,67] num[68,69] )[69,70] +/-[71,72] num[73,74] )[74,75] ;[75,76] name[77,78] ([78,79] ([79,80] name[80,81] ,[81,82] num[83,84] )[84,85] ??[86,88] num[89,90] ,[90,91] ([92,93] name[93,94] ,[94,95] num[96,97] )[97,98] ||[99,101] name[102,103] ([103,104] )[104,105] )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: ExpressionStatement[0,76]
    expression: CallExpression[0,75]
      callee: Identifier[0,1] name="x"
      arguments[0]: LogicalExpression[2,16] operator="||"
        left: SequenceExpression[3,10]
          expressions[0]: Identifier[3,4] name="y"
          expressions[1]: Literal[6,10] raw="null"
        right: Literal[15,16] value=1 raw="1"
      arguments[1]: LogicalExpression[18,31] operator="&&"
        left: SequenceExpression[19,23]
          expressions[0]: Identifier[19,20] name="y"
          expressions[1]: Literal[22,23] value=0 raw="0"
        right: CallExpression[28,31]
          callee: Identifier[28,29] name="f"
      arguments[2]: LogicalExpression[33,47] operator="??"
        left: SequenceExpression[34,41]
          expressions[0]: Identifier[34,35] name="y"
          expressions[1]: Literal[37,41] raw="null"
        right: Literal[46,47] value=1 raw="1"
      arguments[3]: BinaryExpression[49,74] operator="+"
        left: LogicalExpression[50,69] operator="??"
          left: SequenceExpression[51,63]
            expressions[0]: Identifier[51,52] name="y"
            expressions[1]: MemberExpression[54,57]
              object: Identifier[54,55] name="a"
              property: Identifier[56,57] name="b"
            expressions[2]: Literal[59,63] raw="null"
          right: Literal[68,69] value=1 raw="1"
        right: Literal[73,74] value=2 raw="2"
  body[1]: ExpressionStatement[77,107]
    expression: CallExpression[77,106]
      callee: Identifier[77,78] name="x"
      arguments[0]: LogicalExpression[79,90] operator="??"
        left: SequenceExpression[80,84]
          expressions[0]: Identifier[80,81] name="y"
          expressions[1]: Literal[83,84] value=2 raw="2"
        right: Literal[89,90] value=1 raw="1"
      arguments[1]: LogicalExpression[92,105] operator="||"
        left: SequenceExpression[93,97]
          expressions[0]: Identifier[93,94] name="y"
          expressions[1]: Literal[96,97] value=1 raw="1"
        right: CallExpression[102,105]
          callee: Identifier[102,103] name="f"
```

## prints {"mode":"beautify"}: code

```
x((y, null) || 1, (y, 0) && f(), (y, null) ?? 1, ((y, a.b, null) ?? 1) + 2);
x((y, 2) ?? 1, (y, 1) || f());
```

## prints {"mode":"minify"}: code

```
x((y,null)||1,(y,0)&&f(),(y,null)??1,((y,a.b,null)??1)+2);x((y,2)??1,(y,1)||f());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
x((y,1),(y,0),(y,1),(y,a.b,1)+2),x((y,2),(y,1));
```

## prints {"mode":"copy"}: code

```
x((y, null) || 1, (y, 0) && f(), (y, null) ?? 1, ((y, a.b, null) ?? 1) + 2);
x((y, 2) ?? 1, (y, 1) || f());

```
