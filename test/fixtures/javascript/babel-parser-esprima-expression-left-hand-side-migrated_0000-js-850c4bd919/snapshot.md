## tokenizes: tokens

```
new[0,3] name[4,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: NewExpression[0,10]
      callee: Identifier[4,10] name="Button"
```

## prints {"mode":"beautify"}: code

```
new Button();
```

## prints {"mode":"copy"}: code

```
new Button

```

## prints {"mode":"minify"}: code

```
new Button;
```
