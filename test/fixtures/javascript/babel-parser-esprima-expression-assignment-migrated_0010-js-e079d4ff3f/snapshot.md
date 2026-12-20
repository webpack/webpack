## tokenizes: tokens

```
name[0,1] _=[2,6] num[7,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator=">>>="
      left: Identifier[0,1] name="x"
      right: Literal[7,9] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x >>>= 42;
```

## prints {"mode":"minify"}: code

```
x>>>=42;
```

## prints {"mode":"copy"}: code

```
x >>>= 42

```
