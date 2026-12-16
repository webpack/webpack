## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] )[11,12] ([13,14] function[14,22] ([22,23] )[23,24] {[24,25] }[25,26] )[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: IfStatement[0,27]
    test: Identifier[4,11] name="morning"
    consequent: ExpressionStatement[13,27]
      expression: FunctionExpression[14,26]
        body: BlockStatement[24,26]
```

## prints {"mode":"beautify"}: code

```
if (morning) (function () {});
```

## prints {"mode":"minify"}: code

```
if(morning)(function(){});
```

## prints {"mode":"copy"}: code

```
if (morning) (function(){})

```
