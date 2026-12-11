## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] if[20,22] ([22,23] name[23,24] ([24,25] )[25,26] )[26,27] {[27,28] }[28,29] }[29,30] else[30,34] name[35,36] ([36,37] )[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,39]
      body: IfStatement[14,38]
        test: Identifier[17,18] name="x"
        consequent: BlockStatement[19,30]
          body: IfStatement[20,29]
            test: CallExpression[23,26]
              callee: Identifier[23,24] name="a"
            consequent: BlockStatement[27,29]
        alternate: ExpressionStatement[35,38]
          expression: CallExpression[35,38]
            callee: Identifier[35,36] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (x) {
    if (a()) {}
  } else b();
}
```

## prints {"mode":"minify"}: code

```
function f(x){if(x){if(a()){}}else b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f?a():b()}
```

## prints {"mode":"copy"}: code

```
function f(x){if(x){if(a()){}}else b()}
```
