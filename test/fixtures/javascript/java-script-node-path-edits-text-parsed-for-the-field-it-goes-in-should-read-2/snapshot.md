## tokenizes: tokens

```
name[0,1] =[1,2] num[2,3] *[3,4] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,5] operator="*"
        left: Literal[2,3] value=2 raw="2"
        right: Identifier[4,5] name="y"
```

## prints {"mode":"beautify"}: code

```
x = 2 * y;
```

## prints {"mode":"minify"}: code

```
x=2*y;
```

## prints {"mode":"copy"}: code

```
x=2*y;
```
