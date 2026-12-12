## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] [[15,16] name[16,22] .[22,23] name[23,31] ][31,32] =[32,33] name[33,34] ;[34,35] [[35,36] ...[36,39] [[39,40] num[40,41] ][41,42] ][42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,35]
    expression: AssignmentExpression[0,34] operator="="
      left: MemberExpression[0,32] computed
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: MemberExpression[16,31]
          object: Identifier[16,22] name="Symbol"
          property: Identifier[23,31] name="iterator"
      right: Identifier[33,34] name="f"
  body[1]: ExpressionStatement[35,43]
    expression: ArrayExpression[35,43]
      elements: SpreadElement[36,42]
        argument: ArrayExpression[39,42]
          elements: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype[Symbol.iterator] = f;
[...[1]];
```

## prints {"mode":"minify"}: code

```
Array.prototype[Symbol.iterator]=f;[...[1]];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype[Symbol.iterator]=f,[...[1]];
```

## prints {"mode":"copy"}: code

```
Array.prototype[Symbol.iterator]=f;[...[1]]
```
