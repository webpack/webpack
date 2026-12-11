## tokenizes: tokens

```
comment[0,24|2,22|0,2]/* export[25,31] default[32,39] function[40,48] name[49,50] ([50,51] )[51,52] {[53,54] name[55,56] ([56,57] )[57,58] ;[58,59] }[60,61] name[62,63] ([63,64] )[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExportDefaultDeclaration[25,61]
    declaration: FunctionDeclaration[40,61]
      id: Identifier[49,50] name="f"
      body: BlockStatement[53,61]
        body: ExpressionStatement[55,59]
          expression: CallExpression[55,58]
            callee: Identifier[55,56] name="g"
  body[1]: ExpressionStatement[62,66]
    expression: CallExpression[62,65]
      callee: Identifier[62,63] name="f"
```

## prints {"mode":"beautify"}: code

```
export default function f() {
  g();
}
f();
```

## prints {"mode":"minify"}: code

```
export default function f(){g()}f();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export default function f(){g()}
```

## prints {"mode":"copy"}: code

```
/*#__NO_SIDE_EFFECTS__*/ export default function f() { g(); } f();
```
