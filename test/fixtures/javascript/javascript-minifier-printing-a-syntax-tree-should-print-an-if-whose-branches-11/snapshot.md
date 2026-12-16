## tokenizes: tokens

```
if[0,2] ([2,3] function[3,11] ([11,12] )[12,13] {[13,14] name[14,15] ([15,16] )[16,17] }[17,18] ([18,19] )[19,20] )[20,21] name[21,22] ([22,23] )[23,24] ;[24,25] else[25,29] name[30,31] ([31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: IfStatement[0,33]
    test: CallExpression[3,20]
      callee: FunctionExpression[3,18]
        body: BlockStatement[13,18]
          body: ExpressionStatement[14,17]
            expression: CallExpression[14,17]
              callee: Identifier[14,15] name="h"
    consequent: ExpressionStatement[21,25]
      expression: CallExpression[21,24]
        callee: Identifier[21,22] name="g"
    alternate: ExpressionStatement[30,33]
      expression: CallExpression[30,33]
        callee: Identifier[30,31] name="g"
```

## prints {"mode":"beautify"}: code

```
if (
  function () {
    h();
  }()
) g(); else g();
```

## prints {"mode":"minify"}: code

```
if(function(){h()}())g();else g();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
(function(){h()})(),g();
```

## prints {"mode":"copy"}: code

```
if(function(){h()}())g();else g()
```
