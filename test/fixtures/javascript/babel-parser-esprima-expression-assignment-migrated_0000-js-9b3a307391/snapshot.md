## tokenizes: tokens

```
name[0,1] =[2,3] num[4,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,6] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,6] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = 42;
```

## prints {"mode":"minify"}: code

```
x=42;
```

## prints {"mode":"copy"}: code

```
x = 42

```
