## tokenizes: tokens

```
name[0,1] =[2,3] regexp[4,13|5,10|11,13]=/a[/]b/gi ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,13] raw="/a[/]b/gi"
```

## prints {"mode":"beautify"}: code

```
x = /a[/]b/gi;
```

## prints {"mode":"minify"}: code

```
x=/a[/]b/gi;
```
