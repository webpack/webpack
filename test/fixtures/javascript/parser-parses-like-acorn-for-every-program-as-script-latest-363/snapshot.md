## tokenizes: tokens

```
name[0,1] =[2,3] string[4,8|5,7]="" end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] raw="'\\ '"
```

## prints {"mode":"beautify"}: code

```
x = "";
```

## prints {"mode":"minify"}: code

```
x="";
```

## prints {"mode":"copy"}: code

```
x = '\ '
```
