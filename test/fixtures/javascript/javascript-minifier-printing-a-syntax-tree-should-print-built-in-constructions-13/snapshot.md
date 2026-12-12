## tokenizes: tokens

```
var[0,3] name[4,10] ;[10,11] name[11,12] =[12,13] name[13,19] ([19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="Object"
  body[1]: ExpressionStatement[11,21]
    expression: AssignmentExpression[11,21] operator="="
      left: Identifier[11,12] name="x"
      right: CallExpression[13,21]
        callee: Identifier[13,19] name="Object"
```

## prints {"mode":"beautify"}: code

```
var Object;
x = Object();
```

## prints {"mode":"minify"}: code

```
var Object;x=Object();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var Object;x=Object();
```

## prints {"mode":"copy"}: code

```
var Object;x=Object()
```
