## tokenizes: tokens

```
new[0,3] name[4,10] ([10,11] )[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: NewExpression[0,12]
      callee: Identifier[4,10] name="Button"
```

## prints {"mode":"beautify"}: code

```
new Button();
```

## prints {"mode":"copy"}: code

```
new Button()
```

## prints {"mode":"minify"}: code

```
new Button;
```
