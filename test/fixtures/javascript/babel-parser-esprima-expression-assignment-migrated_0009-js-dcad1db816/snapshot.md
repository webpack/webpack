## tokenizes: tokens

```
name[0,1] _=[2,5] num[6,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator=">>="
      left: Identifier[0,1] name="x"
      right: Literal[6,8] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x >>= 42;
```

## prints {"mode":"minify"}: code

```
x>>=42;
```

## prints {"mode":"copy"}: code

```
x >>= 42

```
