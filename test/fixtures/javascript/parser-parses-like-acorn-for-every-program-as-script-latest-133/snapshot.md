## tokenizes: tokens

```
name[0,1] =[2,3] num[4,6]=1n +/-[7,8] num[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,10] operator="+"
        left: Literal[4,6] value=1n raw="1n"
        right: Literal[9,10] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = 1n + 2;
```

## prints {"mode":"minify"}: code

```
x=1n+2;
```
