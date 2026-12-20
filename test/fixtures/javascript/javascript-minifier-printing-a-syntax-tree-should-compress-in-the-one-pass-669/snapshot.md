## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,16] ;[16,17] name[17,18] .[18,19] name[19,27] =[27,28] name[28,29] ;[29,30] name[30,31] =[31,32] name[32,40] ([40,41] string[41,45|42,44]="12" )[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="g"
      init: Identifier[6,16] name="globalThis"
  body[1]: ExpressionStatement[17,30]
    expression: AssignmentExpression[17,29] operator="="
      left: MemberExpression[17,27]
        object: Identifier[17,18] name="g"
        property: Identifier[19,27] name="parseInt"
      right: Identifier[28,29] name="f"
  body[2]: ExpressionStatement[30,46]
    expression: AssignmentExpression[30,46] operator="="
      left: Identifier[30,31] name="x"
      right: CallExpression[32,46]
        callee: Identifier[32,40] name="parseInt"
        arguments: Literal[41,45] value="12" raw="\"12\""
```

## prints {"mode":"beautify"}: code

```
var g = globalThis;
g.parseInt = f;
x = parseInt("12");
```

## prints {"mode":"minify"}: code

```
var g=globalThis;g.parseInt=f;x=parseInt("12");
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var g=globalThis;g.parseInt=f,x=parseInt("12");
```

## prints {"mode":"copy"}: code

```
var g=globalThis;g.parseInt=f;x=parseInt("12")
```
