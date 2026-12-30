## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[15,16] ;[16,17] comment[18,31|20,29|18,20]/* name[32,33] ([33,34] )[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,37]
      body[0]: ExpressionStatement[15,17]
        expression: Identifier[15,16] name="a"
      body[1]: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  a;
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){a;g()}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(a){a,g()}
```

## prints {"mode":"copy"}: code

```
function f(a){ a; /*#__PURE__*/ g() }
```
