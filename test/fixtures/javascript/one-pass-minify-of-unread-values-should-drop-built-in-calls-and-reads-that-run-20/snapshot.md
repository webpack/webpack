## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] =[11,12] name[12,13] ;[13,14] name[14,20] .[20,21] name[21,25] ([25,26] [[26,27] ][27,28] )[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: MemberExpression[0,11]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,11] name="keys"
      right: Identifier[12,13] name="g"
  body[1]: ExpressionStatement[14,29]
    expression: CallExpression[14,29]
      callee: MemberExpression[14,25]
        object: Identifier[14,20] name="Object"
        property: Identifier[21,25] name="keys"
      arguments: ArrayExpression[26,28]
```

## prints {"mode":"beautify"}: code

```
Object.keys = g;
Object.keys([]);
```

## prints {"mode":"minify"}: code

```
Object.keys=g;Object.keys([]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.keys=g,Object.keys([]);
```

## prints {"mode":"copy"}: code

```
Object.keys=g;Object.keys([])
```
