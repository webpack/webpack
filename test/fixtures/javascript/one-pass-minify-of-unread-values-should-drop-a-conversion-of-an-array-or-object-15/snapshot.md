## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,25] =[25,26] name[26,27] ;[27,28] +/-[28,29] {[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: AssignmentExpression[0,27] operator="="
      left: MemberExpression[0,25]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,25] name="toString"
      right: Identifier[26,27] name="f"
  body[1]: ExpressionStatement[28,31]
    expression: UnaryExpression[28,31] prefix operator="+"
      argument: ObjectExpression[29,31]
```

## prints {"mode":"beautify"}: code

```
Object.prototype.toString = f;
+{};
```

## prints {"mode":"minify"}: code

```
Object.prototype.toString=f;+{};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype.toString=f,+{};
```

## prints {"mode":"copy"}: code

```
Object.prototype.toString=f;+{}
```
