## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] :[6,7] ([8,9] name[9,10] ,[10,11] name[12,13] ,[13,14] name[15,16] )[16,17] ;[17,18] name[19,20] ?[21,22] ([23,24] name[24,25] ,[25,26] ([27,28] name[28,29] ,[29,30] name[31,32] )[32,33] )[33,34] :[35,36] name[37,38] ;[38,39] name[40,41] =[42,43] name[44,45] ?[46,47] name[48,49] :[50,51] ([52,53] name[53,54] ,[54,55] name[56,57] ,[57,58] name[59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: ConditionalExpression[0,17]
      test: Identifier[0,1] name="a"
      consequent: Identifier[4,5] name="d"
      alternate: SequenceExpression[9,16]
        expressions[0]: Identifier[9,10] name="b"
        expressions[1]: Identifier[12,13] name="c"
        expressions[2]: Identifier[15,16] name="d"
  body[1]: ExpressionStatement[19,39]
    expression: ConditionalExpression[19,38]
      test: Identifier[19,20] name="a"
      consequent: SequenceExpression[24,33]
        expressions[0]: Identifier[24,25] name="b"
        expressions[1]: SequenceExpression[28,32]
          expressions[0]: Identifier[28,29] name="c"
          expressions[1]: Identifier[31,32] name="d"
      alternate: Identifier[37,38] name="d"
  body[2]: ExpressionStatement[40,62]
    expression: AssignmentExpression[40,61] operator="="
      left: Identifier[40,41] name="x"
      right: ConditionalExpression[44,61]
        test: Identifier[44,45] name="a"
        consequent: Identifier[48,49] name="c"
        alternate: SequenceExpression[53,60]
          expressions[0]: Identifier[53,54] name="b"
          expressions[1]: Identifier[56,57] name="e"
          expressions[2]: Identifier[59,60] name="c"
```

## prints {"mode":"beautify"}: code

```
a ? d : (b, c, d);
a ? (b, c, d) : d;
x = a ? c : (b, e, c);
```

## prints {"mode":"minify"}: code

```
a?d:(b,c,d);a?(b,c,d):d;x=a?c:(b,e,c);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a||(b,c),d,a&&(b,c),d,x=a?c:(b,e,c);
```

## prints {"mode":"copy"}: code

```
a ? d : (b, c, d);
a ? (b, (c, d)) : d;
x = a ? c : (b, e, c);

```
