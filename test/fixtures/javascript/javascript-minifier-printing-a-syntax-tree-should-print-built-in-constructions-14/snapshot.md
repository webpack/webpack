## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] =[13,14] name[14,15] ;[15,16] name[16,17] =[17,18] name[18,24] ([24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: MemberExpression[0,13]
        object: Identifier[0,6] name="window"
        property: Identifier[7,13] name="Object"
      right: Identifier[14,15] name="f"
  body[1]: ExpressionStatement[16,26]
    expression: AssignmentExpression[16,26] operator="="
      left: Identifier[16,17] name="x"
      right: CallExpression[18,26]
        callee: Identifier[18,24] name="Object"
```

## prints {"mode":"beautify"}: code

```
window.Object = f;
x = Object();
```

## prints {"mode":"minify"}: code

```
window.Object=f;x=Object();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
window.Object=f,x=Object();
```

## prints {"mode":"copy"}: code

```
window.Object=f;x=Object()
```
