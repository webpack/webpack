## tokenizes: tokens

```
!/~[0,1] name[1,2] ([2,3] )[3,4] ==/!=/===/!==[4,7] name[7,8] ;[8,9] name[9,10] ([10,11] )[11,12] ,[12,13] void[13,17] name[18,19] ([19,20] )[20,21] ==/!=/===/!==[21,24] name[24,25] ,[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] name[30,31] ([31,32] )[32,33] ,[33,34] !/~[34,35] ([35,36] name[36,37] ,[37,38] name[38,39] ([39,40] )[40,41] )[41,42] ==/!=/===/!==[42,45] name[45,46] ;[46,47] typeof[47,53] name[54,55] .[55,56] name[56,57] ==/!=/===/!==[57,60] name[60,61] ;[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: BinaryExpression[0,8] operator="==="
      left: UnaryExpression[0,4] prefix operator="!"
        argument: CallExpression[1,4]
          callee: Identifier[1,2] name="a"
      right: Identifier[7,8] name="b"
  body[1]: ExpressionStatement[9,30]
    expression: SequenceExpression[9,29]
      expressions[0]: CallExpression[9,12]
        callee: Identifier[9,10] name="f"
      expressions[1]: BinaryExpression[13,25] operator="==="
        left: UnaryExpression[13,21] prefix operator="void"
          argument: CallExpression[18,21]
            callee: Identifier[18,19] name="c"
        right: Identifier[24,25] name="x"
      expressions[2]: CallExpression[26,29]
        callee: Identifier[26,27] name="g"
  body[2]: ExpressionStatement[30,47]
    expression: SequenceExpression[30,46]
      expressions[0]: CallExpression[30,33]
        callee: Identifier[30,31] name="h"
      expressions[1]: BinaryExpression[34,46] operator="==="
        left: UnaryExpression[34,42] prefix operator="!"
          argument: SequenceExpression[36,41]
            expressions[0]: Identifier[36,37] name="d"
            expressions[1]: CallExpression[38,41]
              callee: Identifier[38,39] name="e"
        right: Identifier[45,46] name="y"
  body[3]: ExpressionStatement[47,62]
    expression: BinaryExpression[47,61] operator="==="
      left: UnaryExpression[47,57] prefix operator="typeof"
        argument: MemberExpression[54,57]
          object: Identifier[54,55] name="i"
          property: Identifier[56,57] name="j"
      right: Identifier[60,61] name="k"
```

## prints {"mode":"beautify"}: code

```
!a() === b;
f(), void c() === x, g();
h(), !(d, e()) === y;
typeof i.j === k;
```

## prints {"mode":"minify"}: code

```
!a()===b;f(),void c()===x,g();h(),!(d,e())===y;typeof i.j===k;
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a(),b,f(),c(),x,g(),h(),d,e(),y,i.j,k;
```

## prints {"mode":"copy"}: code

```
!a()===b;f(),void c()===x,g();h(),!(d,e())===y;typeof i.j===k;
```
