## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] /[6,7] name[7,8] /[8,9] name[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,10] operator="/"
        left: BinaryExpression[4,8] operator="/"
          left: Identifier[4,5] name="a"
          right: Identifier[7,8] name="b"
        right: Identifier[9,10] name="g"
```

## prints {"mode":"beautify"}: code

```
x = a / b / g;
```

## prints {"mode":"minify"}: code

```
x=a/b/g;
```

## prints {"mode":"copy"}: code

```
x = a
/b/g
```
