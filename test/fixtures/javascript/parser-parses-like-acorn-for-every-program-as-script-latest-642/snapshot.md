## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] /[6,7] name[7,8] /[8,9] regexp[10,13|11,12]=/c/ end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,13] operator="/"
        left: BinaryExpression[4,8] operator="/"
          left: Identifier[4,5] name="a"
          right: Identifier[7,8] name="b"
        right: Literal[10,13] raw="/c/"
```

## prints {"mode":"beautify"}: code

```
x = a / b / /c/;
```

## prints {"mode":"minify"}: code

```
x=a/b/ /c/;
```

## prints {"mode":"copy"}: code

```
x = a
/b/
/c/
```
