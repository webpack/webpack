## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] )[11,12] name[13,24] ([24,25] )[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: IfStatement[0,26]
    test: Identifier[4,11] name="morning"
    consequent: ExpressionStatement[13,26]
      expression: CallExpression[13,26]
        callee: Identifier[13,24] name="goodMorning"
```

## prints {"mode":"beautify"}: code

```
if (morning) goodMorning();
```

## prints {"mode":"minify"}: code

```
if(morning)goodMorning();
```

## prints {"mode":"copy"}: code

```
if (morning) goodMorning()

```
