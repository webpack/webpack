## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[8,9] ([9,10] )[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[8,11]
    expression: CallExpression[8,11]
      callee: Identifier[8,9] name="x"
```

## prints {"mode":"beautify"}: code

```
x();
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all","preamble":"/* pre */\r\nline"}}: code

```
/* pre */
line
/* a */x();
```

## prints {"mode":"copy"}: code

```
/* a */ x()
```
