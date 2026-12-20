## tokenizes: tokens

```
name[0,1] _=[2,4] num[5,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,7] operator="*="
      left: Identifier[0,1] name="x"
      right: Literal[5,7] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x *= 42;
```

## prints {"mode":"minify"}: code

```
x*=42;
```

## prints {"mode":"copy"}: code

```
x *= 42

```
