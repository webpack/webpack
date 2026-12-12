## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] [[16,17] name[17,23] .[23,24] name[24,35] ][35,36] =[36,37] name[37,38] ;[38,39] +/-[39,40] [[40,41] ][41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,39]
    expression: AssignmentExpression[0,38] operator="="
      left: MemberExpression[0,36] computed
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: MemberExpression[17,35]
          object: Identifier[17,23] name="Symbol"
          property: Identifier[24,35] name="toPrimitive"
      right: Identifier[37,38] name="f"
  body[1]: ExpressionStatement[39,42]
    expression: UnaryExpression[39,42] prefix operator="+"
      argument: ArrayExpression[40,42]
```

## prints {"mode":"beautify"}: code

```
Object.prototype[Symbol.toPrimitive] = f;
+[];
```

## prints {"mode":"minify"}: code

```
Object.prototype[Symbol.toPrimitive]=f;+[];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype[Symbol.toPrimitive]=f,+[];
```

## prints {"mode":"copy"}: code

```
Object.prototype[Symbol.toPrimitive]=f;+[]
```
