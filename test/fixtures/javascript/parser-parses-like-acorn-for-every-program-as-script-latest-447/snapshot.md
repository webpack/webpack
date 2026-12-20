## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,7] name="a‌‍"
```

## prints {"mode":"beautify"}: code

```
x = a‌‍;
```

## prints {"mode":"minify"}: code

```
x=a‌‍;
```
