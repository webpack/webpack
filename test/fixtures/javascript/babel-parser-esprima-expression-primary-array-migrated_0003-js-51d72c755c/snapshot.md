## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[6,8] ,[8,9] ][10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,11]
        elements: Literal[6,8] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = [42];
```

## prints {"mode":"minify"}: code

```
x=[42];
```

## prints {"mode":"copy"}: code

```
x = [ 42, ]
```
