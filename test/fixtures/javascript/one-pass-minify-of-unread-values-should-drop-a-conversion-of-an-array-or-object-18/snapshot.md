## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,24] =[24,25] name[25,26] ;[26,27] +/-[27,28] [[28,29] ][29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,24] name="toString"
      right: Identifier[25,26] name="f"
  body[1]: ExpressionStatement[27,30]
    expression: UnaryExpression[27,30] prefix operator="+"
      argument: ArrayExpression[28,30]
```

## prints {"mode":"beautify"}: code

```
Array.prototype.toString = f;
+[];
```

## prints {"mode":"minify"}: code

```
Array.prototype.toString=f;+[];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.toString=f,+[];
```

## prints {"mode":"copy"}: code

```
Array.prototype.toString=f;+[]
```
