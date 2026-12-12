## tokenizes: tokens

```
comment[0,24|2,22|0,2]/* export[25,31] function[32,40] name[41,42] ([42,43] )[43,44] {[45,46] name[47,48] ([48,49] )[49,50] ;[50,51] }[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExportNamedDeclaration[25,53]
    declaration: FunctionDeclaration[32,53]
      id: Identifier[41,42] name="f"
      body: BlockStatement[45,53]
        body: ExpressionStatement[47,51]
          expression: CallExpression[47,50]
            callee: Identifier[47,48] name="g"
  body[1]: ExpressionStatement[54,58]
    expression: CallExpression[54,57]
      callee: Identifier[54,55] name="f"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  g();
}
f();
```

## prints {"mode":"minify"}: code

```
export function f(){g()}f();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(){g()}
```

## prints {"mode":"copy"}: code

```
/*#__NO_SIDE_EFFECTS__*/ export function f() { g(); } f();
```
