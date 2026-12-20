## tokenizes: tokens

```
while[0,5] ([6,7] true[7,11] )[11,12] name[13,24] ([24,25] )[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: WhileStatement[0,26]
    test: Literal[7,11] value=true raw="true"
    body: ExpressionStatement[13,26]
      expression: CallExpression[13,26]
        callee: Identifier[13,24] name="doSomething"
```

## prints {"mode":"beautify"}: code

```
while (true) doSomething();
```

## prints {"mode":"minify"}: code

```
while(true)doSomething();
```

## prints {"mode":"copy"}: code

```
while (true) doSomething()

```
