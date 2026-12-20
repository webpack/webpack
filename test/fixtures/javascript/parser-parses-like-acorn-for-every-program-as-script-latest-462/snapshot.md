## tokenizes: tokens

```
name[0,1] =[2,3] name[4,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,6] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,6] name="aⅠ"
```

## prints {"mode":"beautify"}: code

```
x = aⅠ;
```

## prints {"mode":"minify"}: code

```
x=aⅠ;
```
