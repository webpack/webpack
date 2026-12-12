## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ,[6,7] ,[7,8] num[9,11] ][12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,13]
        elements[0]: null
        elements[1]: null
        elements[2]: Literal[9,11] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = [, , 42];
```

## prints {"mode":"minify"}: code

```
x=[,,42];
```

## prints {"mode":"copy"}: code

```
x = [ ,, 42 ]
```
