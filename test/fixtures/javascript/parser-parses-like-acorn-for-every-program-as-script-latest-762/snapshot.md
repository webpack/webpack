## tokenizes: tokens

```
name[0,1] =[2,3] string[4,7|5,6]="\ud800" ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,7] value="\ud800" raw="'\ud800'"
```

## prints {"mode":"beautify"}: code

```
x = "\ud800";
```

## prints {"mode":"minify"}: code

```
x="\ud800";
```

## prints {"mode":"copy"}: code

```
"x = '\ud800';"
```
