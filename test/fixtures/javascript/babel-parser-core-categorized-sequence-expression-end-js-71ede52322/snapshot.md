## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[8,9] ,[9,10] name[13,14] )[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="a"
      right: SequenceExpression[8,14]
        expressions[0]: Identifier[8,9] name="b"
        expressions[1]: Identifier[13,14] name="c"
```

## prints {"mode":"beautify"}: code

```
a = (b, c);
```

## prints {"mode":"minify"}: code

```
a=(b,c);
```

## prints {"mode":"copy"}: code

```
a = (
  b,
  c
)

```
