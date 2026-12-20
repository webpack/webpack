## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] ([5,6] name[6,7] )[7,8] =[9,10] num[11,12] )[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: AssignmentExpression[5,12] operator="="
        left: Identifier[6,7] name="a"
        right: Literal[11,12] value=1 raw="1"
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
x = ((a) = 1);
```
