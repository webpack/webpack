## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] name[13,14] ;[14,15] name[16,17] =[18,19] name[20,26] ([26,27] string[27,30|28,29]="a" )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,10] name="Symbol"
      init: Identifier[13,14] name="f"
  body[1]: ExpressionStatement[16,32]
    expression: AssignmentExpression[16,31] operator="="
      left: Identifier[16,17] name="x"
      right: CallExpression[20,31]
        callee: Identifier[20,26] name="Symbol"
        arguments: Literal[27,30] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
var Symbol = f;
x = Symbol("a");
```

## prints {"mode":"minify"}: code

```
var Symbol=f;x=Symbol("a");
```

## prints {"mode":"minify","compress":{"toplevel":false,"unsafe":true,"unsafeSymbols":true},"mangle":{"toplevel":false}}: code

```
var Symbol=f;x=Symbol("a");
```

## prints {"mode":"copy"}: code

```
var Symbol = f;
x = Symbol("a");

```
