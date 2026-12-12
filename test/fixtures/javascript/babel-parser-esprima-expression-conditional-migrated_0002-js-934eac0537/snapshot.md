## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] num[5,6] )[6,7] ?[8,9] num[10,11] :[12,13] num[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,15]
        test: Literal[5,6] value=0 raw="0"
        consequent: Literal[10,11] value=1 raw="1"
        alternate: Literal[14,15] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = 0 ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
x=0?1:2;
```

## prints {"mode":"copy"}: code

```
x = (0) ? 1 : 2

```
