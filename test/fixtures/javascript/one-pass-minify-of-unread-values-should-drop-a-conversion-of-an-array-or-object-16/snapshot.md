## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,24] =[24,25] name[25,26] ;[26,27] +/-[27,28] {[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,24] name="valueOf"
      right: Identifier[25,26] name="f"
  body[1]: ExpressionStatement[27,30]
    expression: UnaryExpression[27,30] prefix operator="+"
      argument: ObjectExpression[28,30]
```

## prints {"mode":"beautify"}: code

```
Object.prototype.valueOf = f;
+{};
```

## prints {"mode":"minify"}: code

```
Object.prototype.valueOf=f;+{};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype.valueOf=f,+{};
```

## prints {"mode":"copy"}: code

```
Object.prototype.valueOf=f;+{}
```
