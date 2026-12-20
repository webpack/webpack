## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ==/!=/===/!==[3,5] null[5,9] ||[9,11] ([11,12] name[12,13] =[13,14] {[14,15] }[15,16] ,[16,17] name[17,18] .[18,19] name[19,20] =[20,21] num[21,22] )[22,23] ;[23,24] name[24,25] .[25,26] name[26,27] ==/!=/===/!==[27,29] null[29,33] &&[33,35] ([35,36] name[36,37] ([37,38] )[38,39] ,[39,40] name[40,41] .[41,42] name[42,43] =[43,44] num[44,45] )[45,46] ;[46,47] name[47,48] .[48,49] name[49,50] ==/!=/===/!==[50,52] null[52,56] ||[56,58] ([58,59] name[59,60] ?[60,61] name[61,62] ([62,63] )[63,64] :[64,65] name[65,66] ([66,67] )[67,68] )[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: LogicalExpression[0,23] operator="||"
      left: BinaryExpression[0,9] operator="!="
        left: MemberExpression[0,3]
          object: Identifier[0,1] name="a"
          property: Identifier[2,3] name="y"
        right: Literal[5,9] raw="null"
      right: SequenceExpression[12,22]
        expressions[0]: AssignmentExpression[12,16] operator="="
          left: Identifier[12,13] name="a"
          right: ObjectExpression[14,16]
        expressions[1]: AssignmentExpression[17,22] operator="="
          left: MemberExpression[17,20]
            object: Identifier[17,18] name="a"
            property: Identifier[19,20] name="y"
          right: Literal[21,22] value=3 raw="3"
  body[1]: ExpressionStatement[24,47]
    expression: LogicalExpression[24,46] operator="&&"
      left: BinaryExpression[24,33] operator="=="
        left: MemberExpression[24,27]
          object: Identifier[24,25] name="a"
          property: Identifier[26,27] name="y"
        right: Literal[29,33] raw="null"
      right: SequenceExpression[36,45]
        expressions[0]: CallExpression[36,39]
          callee: Identifier[36,37] name="b"
        expressions[1]: AssignmentExpression[40,45] operator="="
          left: MemberExpression[40,43]
            object: Identifier[40,41] name="a"
            property: Identifier[42,43] name="y"
          right: Literal[44,45] value=3 raw="3"
  body[2]: ExpressionStatement[47,69]
    expression: LogicalExpression[47,69] operator="||"
      left: BinaryExpression[47,56] operator="!="
        left: MemberExpression[47,50]
          object: Identifier[47,48] name="a"
          property: Identifier[49,50] name="q"
        right: Literal[52,56] raw="null"
      right: ConditionalExpression[59,68]
        test: Identifier[59,60] name="b"
        consequent: CallExpression[61,64]
          callee: Identifier[61,62] name="c"
        alternate: CallExpression[65,68]
          callee: Identifier[65,66] name="d"
```

## prints {"mode":"beautify"}: code

```
a.y != null || (a = {}, a.y = 3);
a.y == null && (b(), a.y = 3);
a.q != null || (b ? c() : d());
```

## prints {"mode":"minify"}: code

```
a.y!=null||(a={},a.y=3);a.y==null&&(b(),a.y=3);a.q!=null||(b?c():d());
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":{"toplevel":false},"ecma":2020}: code

```
a.y??(a={},a.y=3),a.y??(b(),a.y=3),a.q??(b?c():d());
```

## prints {"mode":"copy"}: code

```
a.y!=null||(a={},a.y=3);a.y==null&&(b(),a.y=3);a.q!=null||(b?c():d())
```
