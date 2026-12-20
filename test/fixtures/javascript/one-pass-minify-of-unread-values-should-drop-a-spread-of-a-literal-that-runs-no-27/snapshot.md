## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] [[16,17] name[17,23] .[23,24] name[24,32] ][32,33] =[33,34] name[34,35] ;[35,36] [[36,37] ...[37,40] string[40,43|41,42]="s" ][43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,35] operator="="
      left: MemberExpression[0,33] computed
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="String"
          property: Identifier[7,16] name="prototype"
        property: MemberExpression[17,32]
          object: Identifier[17,23] name="Symbol"
          property: Identifier[24,32] name="iterator"
      right: Identifier[34,35] name="f"
  body[1]: ExpressionStatement[36,44]
    expression: ArrayExpression[36,44]
      elements: SpreadElement[37,43]
        argument: Literal[40,43] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
String.prototype[Symbol.iterator] = f;
[..."s"];
```

## prints {"mode":"minify"}: code

```
String.prototype[Symbol.iterator]=f;[..."s"];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
String.prototype[Symbol.iterator]=f,[..."s"];
```

## prints {"mode":"copy"}: code

```
String.prototype[Symbol.iterator]=f;[..."s"]
```
