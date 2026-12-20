## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] =[13,14] name[14,15] ;[15,16] name[16,22] ([22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: MemberExpression[0,13]
        object: Identifier[0,6] name="window"
        property: Identifier[7,13] name="Object"
      right: Identifier[14,15] name="f"
  body[1]: ExpressionStatement[16,24]
    expression: CallExpression[16,24]
      callee: Identifier[16,22] name="Object"
```

## prints {"mode":"beautify"}: code

```
window.Object = f;
Object();
```

## prints {"mode":"minify"}: code

```
window.Object=f;Object();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
window.Object=f,Object();
```

## prints {"mode":"copy"}: code

```
window.Object=f;Object()
```
