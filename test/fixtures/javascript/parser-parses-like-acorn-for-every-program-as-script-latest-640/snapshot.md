## tokenizes: tokens

```
name[0,1] =[2,3] string[4,16|5,15]="\r\t\b\u000b\f" ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,16] value="\r\t\b\u000b\f" raw="'\\r\\t\\b\\v\\f'"
```

## prints {"mode":"beautify"}: code

```
x = "\r\t\b\v\f";
```

## prints {"mode":"minify"}: code

```
x="\r\t\b\v\f";
```

## prints {"mode":"copy"}: code

```
x = '\r\t\b\v\f';
```
