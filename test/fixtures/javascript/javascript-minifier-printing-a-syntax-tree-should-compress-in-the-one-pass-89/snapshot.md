## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] comment[22,35|24,33|22,24]/* name[36,37] ([37,38] )[38,39] ;[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body: VariableDeclaration[14,40] kind="var"
        declarations: VariableDeclarator[18,39]
          id: Identifier[18,19] name="a"
          init: CallExpression[36,39]
            callee: Identifier[36,37] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){g()}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = /*#__PURE__*/ g(); }
```
