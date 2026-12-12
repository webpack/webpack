## tokenizes: tokens

```
comment[0,24|2,22|0,2]/* export[25,31] {[32,33] name[34,35] }[36,37] ;[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] }[59,60] name[61,62] ([62,63] )[63,64] ;[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ExportNamedDeclaration[25,38]
    specifiers: ExportSpecifier[34,35]
      local: Identifier[34,35] name="f"
      exported: Identifier[34,35] name="f"
  body[1]: FunctionDeclaration[39,60]
    id: Identifier[48,49] name="f"
    body: BlockStatement[52,60]
      body: ExpressionStatement[54,58]
        expression: CallExpression[54,57]
          callee: Identifier[54,55] name="g"
  body[2]: ExpressionStatement[61,65]
    expression: CallExpression[61,64]
      callee: Identifier[61,62] name="f"
```

## prints {"mode":"beautify"}: code

```
export { f };
function f() {
  g();
}
f();
```

## prints {"mode":"minify"}: code

```
export{f};function f(){g()}f();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export{f};function f(){g()}f();
```

## prints {"mode":"copy"}: code

```
/*#__NO_SIDE_EFFECTS__*/ export { f }; function f() { g(); } f();
```
