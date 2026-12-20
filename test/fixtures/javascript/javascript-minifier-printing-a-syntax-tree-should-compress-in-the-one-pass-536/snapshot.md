## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] !/~[3,4] !/~[4,5] ([5,6] name[6,7] ,[7,8] name[8,9] )[9,10] ?[10,11] name[11,12] :[12,13] name[13,14] ;[14,15] name[15,16] =[16,17] !/~[17,18] !/~[18,19] !/~[19,20] ([20,21] name[21,22] &&[22,24] name[24,25] )[25,26] ?[26,27] name[27,28] :[28,29] name[29,30] ;[30,31] if[31,33] ([33,34] !/~[34,35] !/~[35,36] !/~[36,37] name[37,38] )[38,39] name[39,40] ([40,41] )[41,42] ;[42,43] else[43,47] name[48,49] ([49,50] )[50,51] ;[51,52] name[52,53] =[53,54] !/~[54,55] !/~[55,56] ([56,57] !/~[57,58] name[58,59] )[59,60] ?[60,61] name[61,62] :[62,63] name[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,14]
        test: UnaryExpression[2,10] prefix operator="!"
          argument: UnaryExpression[3,10] prefix operator="!"
            argument: UnaryExpression[4,10] prefix operator="!"
              argument: SequenceExpression[6,9]
                expressions[0]: Identifier[6,7] name="a"
                expressions[1]: Identifier[8,9] name="b"
        consequent: Identifier[11,12] name="c"
        alternate: Identifier[13,14] name="d"
  body[1]: ExpressionStatement[15,31]
    expression: AssignmentExpression[15,30] operator="="
      left: Identifier[15,16] name="x"
      right: ConditionalExpression[17,30]
        test: UnaryExpression[17,26] prefix operator="!"
          argument: UnaryExpression[18,26] prefix operator="!"
            argument: UnaryExpression[19,26] prefix operator="!"
              argument: LogicalExpression[21,25] operator="&&"
                left: Identifier[21,22] name="a"
                right: Identifier[24,25] name="b"
        consequent: Identifier[27,28] name="c"
        alternate: Identifier[29,30] name="d"
  body[2]: IfStatement[31,52]
    test: UnaryExpression[34,38] prefix operator="!"
      argument: UnaryExpression[35,38] prefix operator="!"
        argument: UnaryExpression[36,38] prefix operator="!"
          argument: Identifier[37,38] name="a"
    consequent: ExpressionStatement[39,43]
      expression: CallExpression[39,42]
        callee: Identifier[39,40] name="f"
    alternate: ExpressionStatement[48,52]
      expression: CallExpression[48,51]
        callee: Identifier[48,49] name="g"
  body[3]: ExpressionStatement[52,64]
    expression: AssignmentExpression[52,64] operator="="
      left: Identifier[52,53] name="x"
      right: ConditionalExpression[54,64]
        test: UnaryExpression[54,60] prefix operator="!"
          argument: UnaryExpression[55,60] prefix operator="!"
            argument: UnaryExpression[57,59] prefix operator="!"
              argument: Identifier[58,59] name="a"
        consequent: Identifier[61,62] name="c"
        alternate: Identifier[63,64] name="d"
```

## prints {"mode":"beautify"}: code

```
x = !!!(a, b) ? c : d;
x = !!!(a && b) ? c : d;
if (!!!a) f(); else g();
x = !!!a ? c : d;
```

## prints {"mode":"minify"}: code

```
x=!!!(a,b)?c:d;x=!!!(a&&b)?c:d;if(!!!a)f();else g();x=!!!a?c:d;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=(a,b)?d:c,x=a&&b?d:c,a?g():f(),x=a?d:c;
```

## prints {"mode":"copy"}: code

```
x=!!!(a,b)?c:d;x=!!!(a&&b)?c:d;if(!!!a)f();else g();x=!!(!a)?c:d
```
