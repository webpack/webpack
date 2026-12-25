## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] name[3,6] ([6,7] )[7,8] )[8,9] ?[9,10] num[10,11] :[11,12] num[12,13] ;[13,14] ([14,15] name[15,16] =[16,17] name[17,18] ([18,19] )[19,20] )[20,21] ?[21,22] num[22,23] :[23,24] num[24,25] ;[25,26] name[26,27] ([27,28] )[28,29] ,[29,30] ([30,31] num[31,32] ,[32,33] name[33,34] ([34,35] )[35,36] )[36,37] ?[37,38] num[38,39] :[39,40] num[40,41] ,[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] !/~[46,47] ([47,48] ([48,49] num[49,50] ,[50,51] name[51,52] ([52,53] )[53,54] )[54,55] ?[55,56] num[56,57] :[57,58] num[58,59] )[59,60] ;[60,61] ([61,62] num[62,63] ,[63,64] {[64,65] }[65,66] .[66,67] name[67,68] ([68,69] )[69,70] )[70,71] ?[71,72] num[72,73] :[73,74] num[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ConditionalExpression[0,13]
      test: SequenceExpression[1,8]
        expressions[0]: Literal[1,2] value=1 raw="1"
        expressions[1]: CallExpression[3,8]
          callee: Identifier[3,6] name="foo"
      consequent: Literal[10,11] value=1 raw="1"
      alternate: Literal[12,13] value=2 raw="2"
  body[1]: ExpressionStatement[14,26]
    expression: ConditionalExpression[14,25]
      test: AssignmentExpression[15,20] operator="="
        left: Identifier[15,16] name="a"
        right: CallExpression[17,20]
          callee: Identifier[17,18] name="b"
      consequent: Literal[22,23] value=1 raw="1"
      alternate: Literal[24,25] value=2 raw="2"
  body[2]: ExpressionStatement[26,46]
    expression: SequenceExpression[26,45]
      expressions[0]: CallExpression[26,29]
        callee: Identifier[26,27] name="x"
      expressions[1]: ConditionalExpression[30,41]
        test: SequenceExpression[31,36]
          expressions[0]: Literal[31,32] value=1 raw="1"
          expressions[1]: CallExpression[33,36]
            callee: Identifier[33,34] name="c"
        consequent: Literal[38,39] value=1 raw="1"
        alternate: Literal[40,41] value=2 raw="2"
      expressions[2]: CallExpression[42,45]
        callee: Identifier[42,43] name="y"
  body[3]: ExpressionStatement[46,61]
    expression: UnaryExpression[46,60] prefix operator="!"
      argument: ConditionalExpression[48,59]
        test: SequenceExpression[49,54]
          expressions[0]: Literal[49,50] value=1 raw="1"
          expressions[1]: CallExpression[51,54]
            callee: Identifier[51,52] name="d"
        consequent: Literal[56,57] value=1 raw="1"
        alternate: Literal[58,59] value=2 raw="2"
  body[4]: ExpressionStatement[61,75]
    expression: ConditionalExpression[61,75]
      test: SequenceExpression[62,70]
        expressions[0]: Literal[62,63] value=0 raw="0"
        expressions[1]: CallExpression[64,70]
          callee: MemberExpression[64,68]
            object: ObjectExpression[64,66]
            property: Identifier[67,68] name="e"
      consequent: Literal[72,73] value=1 raw="1"
      alternate: Literal[74,75] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(1, foo()) ? 1 : 2;
(a = b()) ? 1 : 2;
x(), (1, c()) ? 1 : 2, y();
!((1, d()) ? 1 : 2);
(0, {}.e()) ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
(1,foo())?1:2;(a=b())?1:2;x(),(1,c())?1:2,y();!((1,d())?1:2);(0,{}.e())?1:2;
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
foo(),a=b(),x(),c(),y(),d()?1:2,{}.e();
```

## prints {"mode":"copy"}: code

```
(1,foo())?1:2;(a=b())?1:2;x(),(1,c())?1:2,y();!((1,d())?1:2);(0,{}.e())?1:2
```
