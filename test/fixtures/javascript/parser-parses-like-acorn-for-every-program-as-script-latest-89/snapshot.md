## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] )[6,7] =[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: AssignmentExpression[4,11] operator="="
        left: Identifier[5,6] name="a"
        right: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = a = 1;
```

## prints {"mode":"minify"}: code

```
x=a=1;
```

## prints {"mode":"copy"}: code

```
x = (a) = 1;
```
