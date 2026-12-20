## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,6] =[6,7] name[7,8] ?[8,9] num[9,10] :[10,11] num[11,12] ;[12,13] else[13,17] if[18,20] ([20,21] name[21,22] )[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] else[27,31] name[32,33] ([33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: IfStatement[0,35]
    test: Identifier[3,4] name="a"
    consequent: ExpressionStatement[5,13]
      expression: AssignmentExpression[5,12] operator="="
        left: Identifier[5,6] name="x"
        right: ConditionalExpression[7,12]
          test: Identifier[7,8] name="b"
          consequent: Literal[9,10] value=1 raw="1"
          alternate: Literal[11,12] value=2 raw="2"
    alternate: IfStatement[18,35]
      test: Identifier[21,22] name="c"
      consequent: ExpressionStatement[23,27]
        expression: CallExpression[23,26]
          callee: Identifier[23,24] name="f"
      alternate: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="f"
```

## prints {"mode":"beautify"}: code

```
if (a) x = b ? 1 : 2; else if (c) f(); else f();
```

## prints {"mode":"minify"}: code

```
if(a)x=b?1:2;else if(c)f();else f();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
a?x=b?1:2:(c,f());
```

## prints {"mode":"copy"}: code

```
if(a)x=b?1:2;else if(c)f();else f()
```
