## tokenizes: tokens

```
name[0,1] =[2,3] regexp[4,9|5,7|8,9]=/re/g end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,9] raw="/re/g"
```

## prints {"mode":"beautify"}: code

```
x = /re/g;
```

## prints {"mode":"minify"}: code

```
x=/re/g;
```

## prints {"mode":"copy"}: code

```
x = /re/g
```
