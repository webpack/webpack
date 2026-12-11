## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] )[11,12] name[13,24] ([24,25] )[25,26] ;[26,27] else[28,32] name[33,40] ([40,41] )[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: IfStatement[0,42]
    test: Identifier[4,11] name="morning"
    consequent: ExpressionStatement[13,27]
      expression: CallExpression[13,26]
        callee: Identifier[13,24] name="goodMorning"
    alternate: ExpressionStatement[33,42]
      expression: CallExpression[33,42]
        callee: Identifier[33,40] name="goodDay"
```

## prints {"mode":"beautify"}: code

```
if (morning) goodMorning(); else goodDay();
```

## prints {"mode":"minify"}: code

```
if(morning)goodMorning();else goodDay();
```

## prints {"mode":"copy"}: code

```
if (morning) goodMorning(); else goodDay()

```
