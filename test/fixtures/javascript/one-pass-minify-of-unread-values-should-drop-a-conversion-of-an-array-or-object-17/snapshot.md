## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,20] =[20,21] name[21,22] ;[22,23] +/-[23,24] [[24,25] ][25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,20] name="join"
      right: Identifier[21,22] name="f"
  body[1]: ExpressionStatement[23,26]
    expression: UnaryExpression[23,26] prefix operator="+"
      argument: ArrayExpression[24,26]
```

## prints {"mode":"beautify"}: code

```
Array.prototype.join = f;
+[];
```

## prints {"mode":"minify"}: code

```
Array.prototype.join=f;+[];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.join=f,+[];
```

## prints {"mode":"copy"}: code

```
Array.prototype.join=f;+[]
```
