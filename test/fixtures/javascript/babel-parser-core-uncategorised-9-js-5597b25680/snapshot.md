## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[6,8] ][9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,10]
        elements: Literal[6,8] value=42 raw="42"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
x=[42];
```
