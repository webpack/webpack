## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] new[3,6] ([6,7] string[7,12|8,11]="abc" .[12,13] name[13,19] ([19,20] num[20,21] ,[21,22] string[22,27|23,26]="def" )[27,28] )[28,29] ,[29,30] new[30,33] ([33,34] name[34,38] .[38,39] name[39,42] ([42,43] +/-[43,44] num[44,45] ,[45,46] num[46,47] )[47,48] )[48,49] ,[49,50] new[50,53] ([53,54] name[54,58] .[58,59] name[59,62] ([62,63] num[63,64] ,[64,65] num[65,66] )[66,67] )[67,68] ([68,69] num[69,70] )[70,71] ,[71,72] new[72,75] ([75,76] name[76,77] ([77,78] num[78,79] )[79,80] )[80,81] ][81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ExpressionStatement[0,82]
    expression: AssignmentExpression[0,82] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,82]
        elements[0]: NewExpression[3,29]
          callee: CallExpression[7,28]
            callee: MemberExpression[7,19]
              object: Literal[7,12] value="abc" raw="\"abc\""
              property: Identifier[13,19] name="concat"
            arguments[0]: Literal[20,21] value=1 raw="1"
            arguments[1]: Literal[22,27] value="def" raw="\"def\""
        elements[1]: NewExpression[30,49]
          callee: CallExpression[34,48]
            callee: MemberExpression[34,42]
              object: Identifier[34,38] name="Math"
              property: Identifier[39,42] name="min"
            arguments[0]: UnaryExpression[43,45] prefix operator="-"
              argument: Literal[44,45] value=1 raw="1"
            arguments[1]: Literal[46,47] value=2 raw="2"
        elements[2]: NewExpression[50,71]
          callee: CallExpression[54,67]
            callee: MemberExpression[54,62]
              object: Identifier[54,58] name="Math"
              property: Identifier[59,62] name="min"
            arguments[0]: Literal[63,64] value=1 raw="1"
            arguments[1]: Literal[65,66] value=2 raw="2"
          arguments: Literal[69,70] value=3 raw="3"
        elements[3]: NewExpression[72,81]
          callee: CallExpression[76,80]
            callee: Identifier[76,77] name="g"
            arguments: Literal[78,79] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = [
  new ("abc".concat(1, "def"))(),
  new (Math.min(-1, 2))(),
  new (Math.min(1, 2))(3),
  new (g(1))()
];
```

## prints {"mode":"minify"}: code

```
x=[new("abc".concat(1,"def")),new(Math.min(-1,2)),new(Math.min(1,2))(3),new(g(1))];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[new"abc1def",new(-1),new 1(3),new(g(1))];
```

## prints {"mode":"copy"}: code

```
x=[new("abc".concat(1,"def")),new(Math.min(-1,2)),new(Math.min(1,2))(3),new(g(1))]
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"literalNew"}}: code

```
x=[new"abc1def",new(-1),new 1,new(g(1))];
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"literalNew"}}: check

```
{"profiles":136,"actualScript":68,"actualModule":68,"recovered":true}
```
